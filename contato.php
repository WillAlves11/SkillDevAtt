<?php
date_default_timezone_set('America/Sao_Paulo');

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // 2. Captura dos dados do formulário
    $nome     = htmlspecialchars($_POST['nome']);
    $email    = htmlspecialchars($_POST['email']);
    $mensagem = htmlspecialchars($_POST['mensagem']);
    $data     = date('d/m/Y H:i:s');

    // 3. Validação 
    if (empty($nome) || empty($email) || empty($mensagem)) {
        echo "<script>alert('Preencha tudo!'); window.history.back();</script>";
        exit;
    }

    
    $linhaLog = "--------------------------------------\n";
    $linhaLog .= "DATA: $data\n";
    $linhaLog .= "NOME: $nome\n";
    $linhaLog .= "EMAIL: $email\n";
    $linhaLog .= "MENSAGEM: $mensagem\n";
    $linhaLog .= "STATUS: Pendente\n";
    $linhaLog .= "--------------------------------------\n\n";

    
    file_put_contents('mensagens.txt', $linhaLog, FILE_APPEND);

    ?>
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Skill Dev | Contato Enviado</title>
        <link rel="stylesheet" href="contato.css?v=<?php echo time(); ?>">
    </head>
    <body>
        <div class="card">
            <div class="icon">🚀</div>
            <h1>Mensagem Recebida!</h1>
            <p>Olá <strong><?php echo $nome; ?></strong>, sua mensagem foi recebida e nossa equipe entrará em contato em breve.</p>
            <a href="index.html" class="btn-voltar">Voltar ao Início</a>
        </div>
    </body>
    </html>
    <?php
} else {
    header("Location: index.html");
}
?>