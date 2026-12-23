# Incidents

## Setup: `npm test` failed with MODULE_NOT_FOUND

## How I found it:
    Found it when I try to run the test cases.

## Cause: 
    Newer Node version expects different pattern so changed it in package.json

Earlier: "test": "node --test test/"

## Fix: 
    Later : "test": "node --test test/*.test.js",
