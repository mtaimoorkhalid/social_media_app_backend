# Social Media App Backend

A REST API for a small social network, built with Express, Sequelize and PostgreSQL. Code is split into routers, controllers, validators and models.

## Features

- Register, log in and log out with JWT; passwords are hashed with bcrypt
- Create, edit and delete posts and comments
- Follow and unfollow users, remove followers
- A timeline with posts from the people you follow, newest first
- Request validation with Joi

## Run it

You need Node.js and a PostgreSQL database.

```bash
npm install
cp .env.example .env   # fill in the values
npm run dev            # http://localhost:3000
```

The tables are created on start.

## Endpoints

Send the token as `Authorization: Bearer <token>` where login is needed.

| Method | Path | Login |
| --- | --- | --- |
| POST | `/register`, `/login` | no |
| POST | `/logout` | yes |
| GET | `/user`, `/post` | no |
| GET | `/user/profile`, `/user/getfollowers`, `/user/getfollowings` | yes |
| PUT | `/user/update` | yes |
| DELETE | `/user/delete` | yes |
| POST | `/user/follow` | yes |
| DELETE | `/user/unfollow`, `/user/removeFollower` | yes |
| GET | `/timeline` | yes |
| POST | `/post` | yes |
| PUT, DELETE | `/post/:postId` | yes |
| GET, POST | `/comment` | yes |
| PUT, DELETE | `/comment/:commentId` | yes |

## License

You're welcome to read the code and learn from it. If you'd like to use it in your own project, please send me a message first. I'm happy to hear from you. The details are in the [LICENSE](LICENSE) file.
