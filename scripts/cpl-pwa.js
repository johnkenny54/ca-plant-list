#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import * as url from "node:url";
import { build, createServer } from "vite";
import { ErrorLog } from "../lib/errorlog.js";
import { Files } from "../lib/files.js";
import { Program } from "../lib/program.js";
import { Taxa } from "../lib/taxonomy/taxa.js";

const program = Program.getProgram();

program.action(generatePWA);

await program.parseAsync();

/**
 * @param {{outputdir:string,datadir:string,showFlowerErrors:boolean}} options
 */
async function generatePWA(options) {
    const outputDir = options.outputdir;
    Files.rmDir(outputDir);
    // const errorLog = new ErrorLog(outputDir + "/errors.tsv");
    // const taxa = new Taxa(
    //     Taxa.getIncludeList(options.datadir),
    //     errorLog,
    //     options.showFlowerErrors,
    // );

    const pkgDir = path.dirname(
        path.dirname(url.fileURLToPath(import.meta.url)),
    );
    const srcDir = path.join(pkgDir, "pwa");

    const rootPath = "src";
    fs.cpSync(srcDir, rootPath, { recursive: true });

    /** @type {import("vite").InlineConfig} */
    const config = {
        root: rootPath,
        build: { outDir: path.resolve("public"), emptyOutDir: true },
    };

    // await build(config);
    const server = await createServer(config);

    await server.listen();
}
