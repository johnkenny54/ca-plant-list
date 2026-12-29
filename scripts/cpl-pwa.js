#!/usr/bin/env node

import { ErrorLog } from "../lib/errorlog.js";
import { Files } from "../lib/files.js";
import { Program } from "../lib/program.js";
import { Taxa } from "../lib/taxonomy/taxa.js";

const program = Program.getProgram();

program.action(build);

await program.parseAsync();

/**
 * @param {{outputdir:string,datadir:string,showFlowerErrors:boolean}} options
 */
async function build(options) {
    const outputDir = options.outputdir;
    Files.rmDir(outputDir);
    const errorLog = new ErrorLog(outputDir + "/errors.tsv");
    const taxa = new Taxa(
        Taxa.getIncludeList(options.datadir),
        errorLog,
        options.showFlowerErrors,
    );

    console.log(taxa.getTaxonList().map((t) => t.getName()));
}
