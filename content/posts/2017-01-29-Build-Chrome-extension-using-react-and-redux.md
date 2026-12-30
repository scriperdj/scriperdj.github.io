---
title: "Building a Chrome extension with React, Redux and Gulp"
date: "2017-01-29"
categories: ["JavaScript", "Node.js"]
summary: "A TodoMVC extension shows how to share state across a Chrome popup, an injected script and a context menu."
---

Building a Chrome extension felt a lot like building a JavaScript app. The [introductory example](https://developer.chrome.com/extensions/getstarted) used a popup to search for images related to the active tab.

The Google search API in that example was already unavailable when I tried it. I wanted an example that would also show how to use [React](https://github.com/facebook/react) and [Redux](http://redux.js.org/docs/introduction/) in an extension.

Even a small extension can get hard to maintain once several views need to share state. A to-do list made a good test case.

##### Prerequisites

This walkthrough assumes some familiarity with React, Redux and the Chrome extension API. These are the resources I used to get started.

* [Chrome extension basics](https://developer.chrome.com/extensions)
* [React-Redux tutorial](https://spapas.github.io/2016/03/02/react-redux-tutorial/)

##### Boilerplate

I found an existing [starter project](https://www.npmjs.com/package/react-chrome-extension-boilerplate) that used [Webpack](https://webpack.github.io/). I preferred [Gulp](http://gulpjs.com/), so I built [my own version](https://www.npmjs.com/package/react-gulp-chrome-extension-boilerplate-browserify) with [Browserify](http://browserify.org/) and [css-modulesify](https://github.com/css-modules/css-modulesify). It was my first open-source contribution.

The TodoMVC example stores tasks through the Chrome storage API and includes a popup, an injected script and a context menu.

![ToDo Chrome Extension Inject.js](/images/posts/todo-react-chrome.png)

##### Installation

* Clone the repo

```bash
$ git clone https://github.com/scriperdj/react-gulp-chrome-extension-boilerplate.git
```

* Install npm dependencies

```bash
$ npm install
```

* Build the extension with Gulp.

```bash
$ gulp
```

* Use Chrome’s [Load unpacked option](https://developer.chrome.com/extensions/getstarted#unpacked) to load the `./dev` folder.

##### Walkthrough

The React source lives in `./app`. If you’ve followed the React and Redux tutorial above, the folder structure should look familiar. The extension uses the Chrome storage API to persist state.

Check out the [storage.js file](https://github.com/scriperdj/react-gulp-chrome-extension-boilerplate/blob/master/app/utils/storage.js) for implementation details.

The code that renders the to-do list lives in `./chrome/extension/todoapp.js`.

The `background.js` script updates the badge count when you add a task, injects `inject.js` into pages on github.com and handles the context menu.

I set up Gulp tasks to bundle JavaScript with Browserify and extract CSS from the React source with css-modulesify and the default PostCSS plugins.

Check out the [gulpfile.js](https://github.com/scriperdj/react-gulp-chrome-extension-boilerplate/blob/master/gulpfile.js) for task configurations.

If you get stuck building or running the extension, let me know. I’ll try to help.
