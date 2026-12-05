import {readFile,writeFile} from 'node:fs/promises';
const [beforePath,afterPath]=process.argv.slice(2);
const before=JSON.parse(await readFile(beforePath,'utf8')),after=JSON.parse(await readFile(afterPath,'utf8'));
for(const value of [before.totalGzip,before.largestGzip,after.totalGzip,after.largestGzip,after.initialGzip])if(!Number.isSafeInteger(value)||value<=0)throw Error('Invalid bundle measurement');
const report={baseline:'d207887',before:{totalGzip:before.totalGzip,largestGzip:before.largestGzip},after:{totalGzip:after.totalGzip,largestGzip:after.largestGzip,initialGzip:after.initialGzip,assistantViewLazy:after.assistantViewLazy,examplesBankLazy:after.examplesBankLazy},deltaGzip:after.totalGzip-before.totalGzip,deltaPercent:Math.round((after.totalGzip/before.totalGzip-1)*10000)/100};
console.log(JSON.stringify(report,null,2));await writeFile('release-reports/phase4-budget-comparison.json',JSON.stringify(report,null,2));
