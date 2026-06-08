<?php
date_default_timezone_set('America/Sao_Paulo');
$senha_definida = "admin123";
$erro = "";


if (isset($_GET['logout'])) {
    
    setcookie("logado", "", time() - 3600, "/"); 
  
    header("Location: admin.php");
    exit;
}


if (isset($_POST['senha'])) {
    if ($_POST['senha'] === $senha_definida) {
       
        setcookie("logado", "true", time() + 3600, "/");
        header("Location: admin.php");
        exit;
    } else {
        $erro = "Senha incorreta!";
    }
}

$esta_logado = isset($_COOKIE['logado']) && $_COOKIE['logado'] === "true";


if ($esta_logado && isset($_GET['responder'])) {
    $arquivo = 'mensagens.txt';
    $id_busca = $_GET['responder'];
    $msg_busca = $_GET['msg'];
    
    if (file_exists($arquivo)) {
        $conteudo = file_get_contents($arquivo);
        
        $trecho_antigo = "EMAIL: $id_busca\nMENSAGEM: $msg_busca\nSTATUS: Pendente";
        $trecho_novo = "EMAIL: $id_busca\nMENSAGEM: $msg_busca\nSTATUS: Respondido";
        
        $novo_conteudo = str_replace($trecho_antigo, $trecho_novo, $conteudo);
        file_put_contents($arquivo, $novo_conteudo);
    }
    header("Location: admin.php");
    exit;
}
?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Skill Dev | Admin CRM</title>
    <link rel="stylesheet" href="admin.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>

<?php if (!$esta_logado): ?>
    <div class="login-card">
        <h2>🔒 Acesso Administrativo</h2>
        <form method="POST">
            <input type="password" name="senha" placeholder="Digite a senha master" required>
            <?php if ($erro): ?>
                <span class="erro" style="color: #ff4d4d; display: block; margin-bottom: 15px;"><?php echo $erro; ?></span>
            <?php endif; ?>
            <button type="submit">Acessar Painel</button>
        </form>
    </div>

<?php else: ?>
    <div class="container-admin">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px;">
            <h1 style="color: #5b7cff;">📊 Gestão de Mensagens</h1>
            <div>
                <a href="admin.php?logout=1" class="btn-sair" style="background: #ff4d4d; color: white; padding: 10px 15px; text-decoration: none; border-radius: 5px;">Sair</a>
            </div>
        </div>
        
        <div class="card-tabela" style="background: rgba(18, 24, 66, 0.8); padding: 20px; border-radius: 15px; border: 1px solid rgba(255,255,255,0.1);">
            <?php
            $arquivo = 'mensagens.txt';
            if (file_exists($arquivo) && filesize($arquivo) > 0) {
                $conteudo = file_get_contents($arquivo);
                $mensagens = explode("--------------------------------------", $conteudo);
                echo "<table style='width:100%; border-collapse: collapse;'>
                        <thead>
                            <tr style='text-align: left; border-bottom: 1px solid rgba(255,255,255,0.1);'>
                                <th style='padding: 15px;'>Data</th>
                                <th style='padding: 15px;'>Cliente</th>
                                <th style='padding: 15px;'>Mensagem</th>
                                <th style='padding: 15px;'>Status</th>
                                <th style='padding: 15px;'>Ação</th>
                            </tr>
                        </thead>
                        <tbody>";
                
                foreach (array_reverse($mensagens) as $msg) {
                    $msg = trim($msg);
                    if (empty($msg)) continue;

                    preg_match('/DATA: (.*)/', $msg, $data);
                    preg_match('/NOME: (.*)/', $msg, $nome);
                    preg_match('/EMAIL: (.*)/', $msg, $email);
                    preg_match('/MENSAGEM: (.*?)STATUS:/s', $msg, $texto);
                    preg_match('/STATUS: (.*)/', $msg, $status);

                    $st = trim($status[1] ?? 'Pendente');
                    $msg_limpa = trim($texto[1] ?? '');
                    $cor_status = ($st == 'Respondido') ? '#25D366' : '#ff9800';

                    echo "<tr style='border-bottom: 1px solid rgba(255,255,255,0.05);'>
                            <td style='padding: 15px; font-size: 12px;'>{$data[1]}</td>
                            <td style='padding: 15px;'><strong>{$nome[1]}</strong><br><small>{$email[1]}</small></td>
                            <td style='padding: 15px;'>{$msg_limpa}</td>
                            <td style='padding: 15px;'><span style='color: {$cor_status}; font-weight: bold;'>{$st}</span></td>
                            <td style='padding: 15px;'>";
                    
                    if ($st == 'Pendente') {
                        echo "<a href='admin.php?responder={$email[1]}&msg=".urlencode($msg_limpa)."' style='background: #5b7cff; color: white; padding: 5px 10px; border-radius: 5px; text-decoration: none; font-size: 12px;'>Resolver</a>";
                    } else {
                        echo "✅";
                    }
                    
                    echo "</td></tr>";
                }
                echo "</tbody></table>";
            } else {
                echo "<p style='text-align: center; opacity: 0.5;'>Nenhum contato registrado.</p>";
            }
            ?>
        </div>
    </div>
<?php endif; ?>

</body>
</html>