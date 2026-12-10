@echo off
title Catalyze Ink helper
rem Starts the helper and opens the deck list in your browser.
start "" "http://localhost:5071/"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0ink-helper.ps1"
