# Objective

Develop a REST API in Node.js + Express to manage room bookings, with
data stored in memory only (JavaScript arrays), and set up a continuous
integration (CI) pipeline on Azure DevOps.

# Useful links

Azure DevOps repository:
https://dev.azure.com/louislevander/ReservationRooms/_git/ReservationRooms

Azure Boards:
https://dev.azure.com/louislevander/ReservationRooms/_boards

Pipelines:
https://dev.azure.com/louislevander/ReservationRooms/_build

# Progress

---

| Feature                 | Status   | Comment               |
| ----------------------- | -------- | --------------------- |
| Rooms API               | Done     |                       |
| Users API               | Done     |                       |
| Bookings API            | Done     |                       |
| CSV export API          | Not done | Group of 3 students   |
| Unit tests              | Done     |                       |
| Integration tests       | Done     |                       |
| Code coverage (min 70%) | Done     | Current coverage: 98% |
| Prettier and ESLint     | Done     |                       |
| CI pipeline             | Done     |                       |
| Branch policies         | Done     |                       |
| README documentation    | Done     |                       |

---

# Getting started

1.  Clone the repository:

    git clone https://dev.azure.com/louislevander/ReservationRooms/_git/ReservationRooms

2.  Install the dependencies:

    npm install

3.  Start the API in development mode (port 3000):

    npm run dev

4.  Check formatting and linting:

    npm run format:check

    npm run lint

5.  Run the tests with code coverage:

    npm run test:coverage

# CI pipeline

- The Azure DevOps pipeline runs on every update of the main branch
  (after each pull request merge). It:

  - installs the dependencies and builds the project,

  - checks the formatting with Prettier,

  - runs ESLint,

  - runs the Jest and Supertest tests with code coverage.

- The pipeline fails if any of these steps fails or if code coverage is
  below 70%.

- Each team member runs their own agent in the Default pool:
  agent-albane, agent-louis and agent-louiscabirol

# Git workflow

- One feature branch per work item, named feature/\<id\>-\<description\>
  (for example feature/42-room-search).

- Commit messages follow the format \<type\>: \<description\> #\<id\>
  (for example feat: add room search by capacity #42).

- Pull requests are merged with Basic merge (no fast-forward), never
  squashed.

- Branch policies on main: at least one reviewer from another team
  member, linked work items required, basic merge only.

# Team roles

---

| Name           | Role                               |
| -------------- | ---------------------------------- |
| Albane Crambly | Rooms API                          |
| Louis Cabirol  | Users API + CI pipeline completion |
| Louis Levander | Bookings API + documentation       |

---

# Conclusion

During the project, we struggled with the commit messages because whenever we made a mistake in one of them, it was really difficult to change it afterwards.

The Q&A sessions at the beginning of each lesson really helped us correct our mistakes. But the project instructions weren't regularly updated when students or professors provided more information. It could have helped us keep track of everything. Despite that, we liked the simplicity of the project.

One of the things we really regretted was not having completed the pipeline at the beginning of the project. Apart from that, the project went well in the end.
