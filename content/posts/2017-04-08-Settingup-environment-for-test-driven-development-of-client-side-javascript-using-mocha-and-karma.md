---
title: "Setting up test-driven development for JavaScript with Mocha, Karma and Watchify"
date: "2017-04-08"
categories: ["JavaScript"]
summary: "Run JavaScript tests in real browsers, connect a phone to the test runner and rerun tests as files change."
---

Getting a JavaScript app started is easy. Keeping it working as the logic grows is where I’ve found automated tests earn their keep.

For the initial setup, I used this [guide to building a client-side JavaScript project with Gulp and Browserify](https://fluxusfrequency.github.io/blog/2015/02/04/setting-up-a-client-side-javascript-project-with-gulp-and-browserify/).

##### JavaScript unit tests

I like [Mocha](http://mochajs.org/) and [Chai](http://chaijs.com) because the tests read naturally.

My example uses a [helper function](https://github.com/scriperdj/Javascript-automated-unit-testing-with-browsers/blob/master/src/helpers.js) that takes a URL and converts its query string into an object.

Here’s the [test for that helper](https://github.com/scriperdj/Javascript-automated-unit-testing-with-browsers/blob/master/test/helpers.test.js).

Run the test with Mocha.

```bash
$ mocha --compilers js:babel-core/register
```

What happens when a function needs the DOM? [jsdom-global](https://github.com/rstacruz/jsdom-global) can supply a document for a unit test. I also wanted to run the tests in real browsers on several devices.

##### Testing in real browsers with Karma

[Karma](http://karma-runner.github.io/1.0/index.html) runs the same tests across browsers and devices.

After setting up Karma, install the [browser launchers](http://karma-runner.github.io/1.0/config/browsers.html) you need and update the configuration file.

This command starts Karma, opens the configured browsers and runs the tests once.

```bash
$ ./node_modules/.bin/karma start karma.conf.js --log-level debug --single-run
```

##### Connecting devices and rerunning tests on changes

With Karma running in watch mode, I added my Android phone by opening the test runner’s URL in its browser. The tests ran on the phone as soon as it connected.

![Karma Testing](/images/posts/karma-testing.gif)

Set `autoWatch: true` in the Karma configuration to rerun the tests whenever a file changes. To step through a function, add a `debugger` statement and open the browser’s developer tools.

I put the [starter project and Gulp tasks on GitHub](https://github.com/scriperdj/Javascript-automated-unit-testing-with-browsers).
