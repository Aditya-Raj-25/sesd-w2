#!/usr/bin/env node
import * as dotenv from "dotenv";
import { Command } from "commander";
import axios from "axios";

dotenv.config();

const program = new Command();

program
    .name("sesd-w2")
    .description("SESD Workshop 2 - TypeScript CLI")
    .version("1.0.0");

// Greet command
program
    .command("greet <name>")
    .description("Greet someone by name")
    .action((name: string) => {
        console.log(`Hello, ${name}!`);
    });

// Add command
program
    .command("add <n1> <n2>")
    .description("Add two numbers")
    .action((n1: string, n2: string) => {
        const num1 = parseFloat(n1);
        const num2 = parseFloat(n2);
        if (isNaN(num1) || isNaN(num2)) {
            console.error("Both arguments must be numbers.");
            process.exit(1);
        }
        console.log(`${num1} + ${num2} = ${num1 + num2}`);
    });

// Subtract command
program
    .command("sub <n1> <n2>")
    .description("Subtract two numbers")
    .action((n1: string, n2: string) => {
        const num1 = parseFloat(n1);
        const num2 = parseFloat(n2);
        if (isNaN(num1) || isNaN(num2)) {
            console.error("Both arguments must be numbers.");
            process.exit(1);
        }
        console.log(`${num1} - ${num2} = ${num1 - num2}`);
    });

// Multiply command
program
    .command("mul <n1> <n2>")
    .description("Multiply two numbers")
    .action((n1: string, n2: string) => {
        const num1 = parseFloat(n1);
        const num2 = parseFloat(n2);
        if (isNaN(num1) || isNaN(num2)) {
            console.error("Both arguments must be numbers.");
            process.exit(1);
        }
        console.log(`${num1} * ${num2} = ${num1 * num2}`);
    });

// Divide command
program
    .command("div <n1> <n2>")
    .description("Divide two numbers")
    .action((n1: string, n2: string) => {
        const num1 = parseFloat(n1);
        const num2 = parseFloat(n2);
        if (isNaN(num1) || isNaN(num2)) {
            console.error("Both arguments must be numbers.");
            process.exit(1);
        }
        if (num2 === 0) {
            console.error("Cannot divide by zero.");
            process.exit(1);
        }
        console.log(`${num1} / ${num2} = ${num1 / num2}`);
    });

// Pokemon fetch command
program
    .command("pokemon <name>")
    .description("Fetch info about a Pokemon from PokeAPI")
    .action(async (name: string) => {
        try {
            const res = await axios.get(
                `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
            );
            const p = res.data;
            console.log(`\nPokemon: ${p.name.toUpperCase()}`);
            console.log(`ID: ${p.id}`);
            console.log(`Height: ${p.height}`);
            console.log(`Weight: ${p.weight}`);
            console.log(
                `Types: ${p.types.map((t: any) => t.type.name).join(", ")}`
            );
            console.log(
                `Abilities: ${p.abilities.map((a: any) => a.ability.name).join(", ")}`
            );
        } catch (error: any) {
            if (error.response?.status === 404) {
                console.error(`Pokemon "${name}" not found.`);
            } else {
                console.error("Failed to fetch Pokemon data:", error.message);
            }
            process.exit(1);
        }
    });

// Joke fetch command
program
    .command("joke")
    .description("Fetch a random programming joke")
    .action(async () => {
        try {
            const res = await axios.get(
                "https://official-joke-api.appspot.com/jokes/programming/random"
            );
            const joke = res.data[0];
            console.log(`\nSetup: ${joke.setup}`);
            console.log(`Punchline: ${joke.punchline}`);
        } catch (error: any) {
            console.error("Failed to fetch joke:", error.message);
            process.exit(1);
        }
    });

// Weather command using Open-Meteo (no API key needed)
program
    .command("weather <lat> <lon>")
    .description("Get current weather for a location (lat, lon)")
    .action(async (lat: string, lon: string) => {
        try {
            const res = await axios.get(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
            );
            const w = res.data.current_weather;
            console.log(`\nCurrent Weather at (${lat}, ${lon}):`);
            console.log(`Temperature: ${w.temperature}°C`);
            console.log(`Wind Speed: ${w.windspeed} km/h`);
            console.log(`Wind Direction: ${w.winddirection}°`);
        } catch (error: any) {
            console.error("Failed to fetch weather:", error.message);
            process.exit(1);
        }
    });

program.parse(process.argv);