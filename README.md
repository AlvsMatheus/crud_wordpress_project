# Full Stack CRUD - Next.js + WordPress (Docker)

Projeto full-stack com frontend em Next.js e backend em WordPress (headless CMS), containerizado com Docker. O sistema consome a REST API do WordPress e utiliza ACF para gerenciamento de conteúdo estruturado.

O projeto consegue realizar todos os requisitos do teste: criação,listagem, busca e deleção de cadastros.


## Sobre o projeto

Este projeto foi desenvolvido como uma aplicação CRUD full-stack utilizando:

- WordPress como CMS (backend)
- ACF para estruturação de campos personalizados
- Next.js no frontend consumindo a REST API do WordPress
- Docker para ambiente totalmente isolado e reproduzível

O objetivo foi criar uma aplicação que possa ser executada com um único comando, sem necessidade de configuração manual além do .env.

## Escolha de Stack

Frontend: 

Next.js - Escolhi essa tecnologia porque tenho mais maestria utilizando ela no frontend, o Next garante SEO do website, renderização rápida e segurança. O SSR foi essencial para manter a fluidez do site e a tipagem do typescrip deixa o projeto seguro.

Tailwind - Optei por tailwind para uma estilização mais rápida e padrão no mercado.

Framer-motion - A decisão de usar o framer motion foi para implementar simples animações e deixar o ambiente mais profissional.

Shadcn/ui - O uso dessa biblioteca foi uma recomendação do próprio teste, consegui ganhar na produção ao utilizar um formulário já pronto e responsivo, o SEO também é garantido com o uso dos inputs dessa biblioteca.

zod - A biblioteca zod foi de extrema importância uma vez que permitiu uma validação do conteúdo e manteve o código limpo sem dezenas de if/else.

Backend:

Wordpress - Foi utilizado como backend, é um dos requisitos do teste, todos os dados foram armazenados em formato de posts.

ACF - O plugin Advanced Custom Fields foi um requisito do teste, ele foi instalado no projeto e encontra-se com os campos já configurados.

infraestrutura:

Docker / Docker compose - Requisito do projeto, tornou possível realizar a instalação inteira do projeto de modo unificado com somente um comando "Docker compose up --build"

# Como rodar o projeto

## Instalação: 

1. Extraia o arquivo zip:
crud_project.zip

2. Acesse a pasta criada:
crud_project

3. Renomeie o .env.example para .env.local

4. descomente as credenciais no .env.local

5. limpe o ambiente:
`docker compose down -v`

6. suba o ambiente:
`docker compose up --build`

7. Acesse:
Frontend: http://localhost:3000  
WordPress: http://localhost:8000  
Admin: http://localhost:8000/wp-admin

OBS: Não é necessário configurar o backend, o comando build torna o projeto pronto, portanto é possível utilizar docker compose up --build e acessar diretamente o http://localhost:3000.  

## Teste rápido

Após rodar o projeto:

1. Abra http://localhost:3000
2. Crie um registro
3. Verifique no dashboard
4. Confirme na API WordPress

# Arquitetura

Frontend (Next.js)
        ↓
REST API
        ↓
WordPress (ACF)
        ↓
MySQL (Docker)

## Organização do frontend

Existem 3 páginas no projeto, /home, /cadastro e /dashboard.

/home: É a primeira pagina do projeto, funciona como a ligação entre o cadastro de usuários e o dashboard.

/cadastro: Aqui o cadastro de usuários é realizado, ele utiliza o componente reutilizável "UserForm.tsx", formulário para criação e edição de usuários que se comunica com o userService.ts

/dashboard: Nessa página há um .map que lista os usuários e cria um botão de edição e deleção de cada um. A edição funciona também no componente UserForm.tsx, onde há opção de edição ou cadastro.

## Banco de dados

O projeto já inclui um dump automático localizado em:

/db/init.sql

Esse arquivo é executado automaticamente ao subir os containers, garantindo que o sistema já venha populado.

## Observações

- O projeto foi testado com `docker compose up --build`
- Não é necessário instalar dependências manualmente
- O banco é restaurado automaticamente via init.sql

## Teste de funcionamento

Após subir o projeto:

1. WordPress abre sem instalação
2. Posts já aparecem no painel
3. API retorna dados
4. Frontend consome automaticamente os dados

# Desafios do projeto

## Autenticação

Para autenticação com o WordPress REST API, foi utilizada Application Passwords nativa do WordPress, evitando necessidade de JWT e simplificando o fluxo de autenticação.

# Autor

Desenvolvido por Matheus Alves

linkedin: https://www.linkedin.com/in/alvmatheuus/
github: https://github.com/AlvsMatheus
número (whatsapp): (21)969376791