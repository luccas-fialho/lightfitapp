# Light Fitness - Digital Workout Plan Management System

[Português](README.md) · **English**

This project is a progressive web app (PWA) built to digitize and manage the weight training plans of the Light Fitness gym. The system was designed as part of the outreach practices (Práticas Extensionistas) of the Systems Analysis and Development program at PUCPR, aiming to replace paper-based methods with a digital interface that works well for both trainers and students.

## Project Context

The main goal is to streamline the trainers' workflow and improve how students follow their training. The application lets trainers manage student records and build personalized training programs, while students quickly access their workouts from their phones.

## Functional Requirements

### Admin Panel (Trainer)

- Full student management (create, edit and delete).

- Uniqueness validation for student enrollment numbers, preventing duplicate records.

- Training programs linked individually to each student.

- Workouts split into blocks (e.g. Workout A, B, C).

- Dynamic exercise library categorized by muscle group.

- Deletion with referential integrity (cascade delete).

### Interface and User Experience

- Responsive design optimized for tablets and smartphones.

## Technologies

- Next.js (App Router)

- TypeScript

- Tailwind CSS

- Prisma

- PostgreSQL (Supabase)

- Docker (local Postgres database)

## Data Architecture

The database was modeled following referential integrity rules, using these main models:

- User: stores trainers (sign-in by email) and students (sign-in by enrollment number).

- WorkoutProgram: defines the goal and duration of the training cycle.

- WorkoutSplit: organizes the workout splits (A, B, C, etc.).

- Exercise: general catalog of available exercises.

- WorkoutExercise: relationship that defines the sets, reps and order of the exercises in a workout.

- WorkoutHistory: history of workouts completed by students.

## Development Environment Setup

### Requirements

- Docker
- Node v24+
- Git

To run the project locally, follow the steps below:

- Clone the repository:

```sh
git clone https://github.com/luccas-fialho/lightfitapp.git
```

- Install the dependencies:

```sh
npm ci
```

- Copy the `.env.example` file:

```sh
cp .env.example .env
```

- Start the database container:

```sh
npm run supabase:start
```

- Run the Prisma migrations to set up the database:

```sh
npx prisma migrate dev

npx prisma generate

npx prisma db seed
```

- Start the development server:

```sh
npm run dev
```

## Outreach Practices and Social Impact

As an outreach project, applying technology aimed to directly benefit the local community, providing:

- Less paper use and waste of physical materials.

- Better organization of the gym's administrative data.

- Wider access to technology for tracking health and well-being.

## Author

Built by [Luccas Fialho](https://linkedin.com/in/luccas-fialho) as an academic activity for PUCPR.
