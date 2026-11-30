<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class AuthController extends Controller
{
    public function showLogin(): View
    {
        return view('auth.login');
    }

    public function login(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            throw ValidationException::withMessages([
                'email' => __('auth.failed'),
            ]);
        }

        $request->session()->regenerate();

        // Conta reativada: descarta um eventual motivo de banimento antigo.
        $request->session()->forget('ban_reason');

        return redirect()->intended(route('inicio'));
    }

    /**
     * Tela de conta banida: mostra o motivo escrito pelo administrador.
     * Sem motivo na sessão (ex.: acesso direto), volta para o login.
     */
    public function showBanned(): View|RedirectResponse
    {
        $reason = session('ban_reason');

        if ($reason === null || $reason === '') {
            return redirect()->route('login');
        }

        return view('auth.banned', ['reason' => $reason]);
    }

    public function showRegister(): View
    {
        return view('auth.register');
    }

    public function register(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email', 'mx_domain'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
            'role' => ['required', 'in:patient,doctor'],
            'specialty' => ['required_if:role,doctor', 'nullable', 'string', 'max:100'],
            'crm' => ['required_if:role,doctor', 'nullable', 'string', 'max:30', 'exists_crm'],
        ]);

        // Validação de e-mail: domínio precisa ter registro MX ou A/AAAA na internet.
        $email = $data['email'];
        $dominio = strtolower(substr(strrchr($email, '@'), 1));
        if ($dominio && ! @getmxrr($dominio, $mxHosts) && ! @checkdnsrr($dominio, 'A') && ! @checkdnsrr($dominio, 'AAAA')) {
            throw ValidationException::withMessages([
                'email' => "O domínio \"{$dominio}\" do seu e-mail não foi encontrado ou não publica registro MX. Use um endereço real (ex: gmail.com, hotmail.com, outlook.com).",
            ]);
        }

        // Médicos entram como pendentes e só publicam após aprovação do admin.
        $isDoctor = $data['role'] === User::ROLE_DOCTOR;

        // Validação de CRM: médico só pode ser criado se o CRM existir no dataset estático (número + UF).
        if ($isDoctor && $data['crm']) {
            $crmDataset = json_decode(file_get_contents(resource_path('data/crm_registros.json')), true);
            $crmNormalizado = strtoupper(trim($data['crm']));
            $valido = false;
            foreach ($crmDataset as $registro) {
                if (strtoupper(trim($registro['numero_uf'])) === $crmNormalizado) {
                    $valido = true;
                    break;
                }
            }
            if (!$valido) {
                throw ValidationException::withMessages([
                    'crm' => "O CRM informado não consta na base oficial do CNES/DATASUS. Verifique o número e a UF (ex: CRM-BA 12345).",
                ]);
            }
        }

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => $data['password'],
            'role' => $data['role'],
            'specialty' => $data['specialty'] ?? null,
            'crm' => $data['crm'] ?? null,
            'status' => $isDoctor ? User::STATUS_PENDING : User::STATUS_APPROVED,
        ]);

        Auth::login($user);

        $request->session()->regenerate();

        if ($isDoctor) {
            return redirect()->route('inicio')->with('success',
                'Cadastro enviado! Sua conta de médico aguarda aprovação do administrador.');
        }

        return redirect()->route('inicio')->with('success', 'Conta criada com sucesso!');
    }

    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('inicio');
    }
}
