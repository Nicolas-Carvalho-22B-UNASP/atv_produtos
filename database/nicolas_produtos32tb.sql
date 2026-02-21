-- Banco de dados: web_03tb
-- Tabela: nicolas_produtos32tb
-- Criado para a atividade de cadastro de produtos

USE web_03tb;

CREATE TABLE IF NOT EXISTS nicolas_produtos32tb (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10, 2) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    imagem_url LONGTEXT,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);