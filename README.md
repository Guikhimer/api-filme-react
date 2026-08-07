# CineVerse

Aplicação web de catálogo de filmes criada com React e integrada à API do [TMDB](https://www.themoviedb.org/). Ela permite explorar títulos, pesquisar filmes, consultar detalhes, criar uma conta e montar uma lista pessoal.

## Funcionalidades

- Exploração de filmes populares e da seção **Melhores avaliados**.
- Menu de categorias: Ação, Comédia, Drama, Terror e Ficção científica.
- Pesquisa reativa: os resultados são atualizados após uma pequena pausa na digitação.
- Página de detalhes em `/movie/:id`, com informações, gêneros e trailer quando disponível.
- Cadastro e login com validação básica de nome, e-mail e senha.
- Lista pessoal de favoritos, acessível em **Minha lista**.
- Compartilhamento da lista por meio do recurso nativo do dispositivo ou cópia para a área de transferência.
- Comentários nos filmes para usuários autenticados.

> Nesta versão, contas, favoritos e comentários são armazenados no `localStorage` do navegador. Portanto, os dados ficam disponíveis apenas no mesmo navegador e dispositivo. Para uso em produção, o ideal é integrar um backend e banco de dados.

## Tecnologias

- React 18
- React Router DOM 6
- Context API
- LocalStorage
- TMDB API
- CSS responsivo

## Pré-requisitos

Antes de começar, instale:

- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- npm (instalado junto com o Node.js)
- Uma chave de API do TMDB

## Configuração da API do TMDB

1. Crie uma conta no [TMDB](https://www.themoviedb.org/signup).
2. Gere uma chave de API em [Configurações da API](https://www.themoviedb.org/settings/api).
3. Na raiz do projeto, crie ou edite o arquivo `.env`.
4. Adicione sua chave no formato abaixo:

```env
REACT_APP_KEY=sua_chave_do_tmdb_aqui
```

5. Sempre que alterar o `.env`, reinicie o servidor de desenvolvimento.

> O arquivo `.env` não deve ser enviado ao Git, pois pode conter chaves privadas.

## Como executar o projeto

No terminal, dentro da pasta do projeto, execute:

```bash
npm install
npm start
```

Depois, abra [http://localhost:3000](http://localhost:3000) no navegador.

## Como usar

### Explorar e pesquisar

- Use o menu superior para filtrar filmes por categoria.
- Digite o nome de um filme na barra de busca. A pesquisa é realizada automaticamente após a pausa na digitação.
- Clique em **Saiba mais** ou em um card para abrir os detalhes do filme.

### Criar conta e fazer login

1. Clique em **Entrar** no menu superior.
2. Se ainda não possuir uma conta, selecione **Cadastre-se**.
3. Informe nome, e-mail e senha com pelo menos 6 caracteres.
4. Após o cadastro, o login é efetuado automaticamente.

### Salvar filmes na lista pessoal

1. Abra a página de um filme.
2. Com o login realizado, clique em **Salvar na minha lista**.
3. Acesse **Minha lista** pelo menu superior para ver os filmes salvos.
4. Clique novamente no botão na página do filme para removê-lo da lista.

### Comentar um filme

1. Faça login.
2. Abra o filme desejado.
3. Na seção **Comentários**, escreva sua mensagem e clique em **Publicar**.

### Compartilhar a lista

1. Acesse **Minha lista**.
2. Clique em **Compartilhar lista**.
3. Em dispositivos compatíveis, selecione o aplicativo de compartilhamento. Caso contrário, a lista é copiada para a área de transferência.

## Rotas da aplicação

| Rota | Descrição |
| --- | --- |
| `/` | Página inicial, categorias e busca |
| `/movie/:id` | Detalhes, trailer, favoritos e comentários |
| `/login` | Login |
| `/register` | Cadastro |
| `/my-list` | Lista pessoal de filmes |

## Comandos disponíveis

```bash
# Executa a aplicação em desenvolvimento
npm start

# Gera a versão otimizada para produção na pasta build
npm run build

# Executa os testes configurados
npm test
```
