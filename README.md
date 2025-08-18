# LekkerForecast

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Temperature Display

As a South African I only know one way of telling the temperature:

```
🔆 Degrees Celsius 🔆
```

## Design Decisions

```
- Mobile first design (responsive) using Bootstrap 5.
- Used Angular 19 because it has an established built in state management facility called Angular Signals
  and this was an opportunity for me to use it. Angular 19 also supports standalone components which makes
  it the perfect version to compete with React as a modern day framework. 
- Spent a LOT of time on design to provide a true modern experience of what a commercial weather app looks
  like, using the API results to change the background colors and gradients based on the returned results
  including appropriate icons per weather state (dynamic backgrounds).
- Multi Component design: Even though this could've been done in one component (AppComponent) I decided to
  demonstrate best practices of seperation of concerns by seperating key functions into different components.
- Animations: While there were no requirement for animations, I decided to add a few on the suggested cities
  and the weather display tile when a result is returned.
```

## Deployed Instance of this assessment ˖⁺‧₊˚✦

https://lekker-forecast.web.app/
