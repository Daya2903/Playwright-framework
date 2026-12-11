import fs from 'fs'
import {parse} from 'csv-parse'

export function getJsonData<T>(path:string) {
    const fileContents=fs.readFileSync(path,'utf-8')
    return JSON.parse(fileContents) as T[]
}
export function getCsvData<T>(path:string){
const fileContent=fs.readFileSync(path,'utf-8');
return parse(fileContent,{columns:true,skip_empty_lines:true}) as T;
}
export function getExcelData<T>(path:string){

}