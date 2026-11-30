<?php
/**
 * Verifica se o domínio de um e-mail realmente existe (requisito do cadastro HAWB).
 *
 * Checagem DNS: o domínio precisa publicar registro MX (servidor de e-mail) ou,
 * na ausência de MX, um registro A/AAAA válido. Domínios inexistentes
 * (ex.: "naoexiste123.com") são rejeitados antes de criar a conta.
 *
 * @return string|null Mensagem de erro em pt-BR, ou null se o domínio for válido.
 */
function validarDominioEmail(string $email): ?string
{
    $dominio = strtolower(substr(strrchr($email, '@'), 1));

    if ($dominio === '' || ! preg_match('/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/', $dominio)) {
        return 'Informe um e-mail válido com domínio real (ex: nome@gmail.com).';
    }

    // Servidores de e-mail do domínio (MX).
    $mx = @getmxrr($dominio, $mxHosts);
    if ($mx && ! empty($mxHosts)) {
        return null;
    }

    // Alguns domínios válidos não publicam MX e aceitam e-mail no registro A.
    if (@checkdnsrr($dominio, 'A') || @checkdnsrr($dominio, 'AAAA')) {
        return null;
    }

    // Nem MX nem A: o domínio não existe ou não recebe e-mails.
    if (! @checkdnsrr($dominio, 'NS') && ! @checkdnsrr($dominio, 'SOA')) {
        return "O e-mail \"{$email}\" não existe: o domínio \"" . $dominio . "\" não foi encontrado na internet. Use um endereço real (ex: gmail.com, hotmail.com, outlook.com).";
    }

    return "O domínio \"{$dominio}\" do seu e-mail não possui servidor de e-mail (MX). Use um endereço que realmente exista (ex: gmail.com, hotmail.com, outlook.com).";
}
