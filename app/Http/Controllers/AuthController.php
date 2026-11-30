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
        // Anti-duplicação (feito antes da validação para mostrar a mensagem em português):
        // não permite outra conta com o MESMO nome e o MESMO e-mail.
        // A comparação ignora maiúsculas/minúsculas e espaços extras.
        $nomeNorm = mb_strtolower(trim(preg_replace('/\s+/', ' ', (string) $request->input('name', ''))), 'UTF-8');
        $emailNorm = mb_strtolower(trim((string) $request->input('email', '')), 'UTF-8');
        if ($nomeNorm !== '' && $emailNorm !== '') {
            $duplicada = User::query()
                ->whereRaw('LOWER(TRIM(name)) = ?', [$nomeNorm])
                ->whereRaw('LOWER(TRIM(email)) = ?', [$emailNorm])
                ->exists();
            if ($duplicada) {
                throw ValidationException::withMessages([
                    'email' => 'Já existe uma conta cadastrada com este nome e e-mail. Use outro nome ou outro e-mail.',
                ]);
            }
        }

        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
            'role' => ['required', 'in:patient,doctor'],
            'specialty' => ['required_if:role,doctor', 'nullable', 'string', 'max:100'],
            'crm' => ['required_if:role,doctor', 'nullable', 'string', 'max:30'],
        ], [
            'email.unique' => 'Este e-mail já está cadastrado. Use outro e-mail ou entre na sua conta.',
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
            $crmPath = database_path('data/crm_registros.json');
            $crmDataset = json_decode((string) file_get_contents($crmPath), true);
            $registros = $crmDataset['registros'] ?? (is_array($crmDataset) ? $crmDataset : []);

            // Normaliza a entrada: "CRM-BA 12345", "crm/ba 12345" ou "BA 12345" -> "CRM BA 12345".
            $crmNorm = strtoupper(trim(preg_replace('/\s+/', ' ', str_replace(['/', '.', '-'], ' ', $data['crm']))));
            if (! str_starts_with($crmNorm, 'CRM ')) {
                $crmNorm = 'CRM ' . $crmNorm;
            }

            $valido = false;
            foreach ($registros as $registro) {
                $valor = strtoupper(trim(preg_replace('/\s+/', ' ', (string) ($registro['numero_uf'] ?? ''))));
                $valor = str_replace('-', ' ', $valor);
                if ($valor === $crmNorm) {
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
