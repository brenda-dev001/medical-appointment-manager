import { Person } from "./Person.js";

export class Doctor extends Person{
    constructor(name, age, cpf, specialty){
        super(name, age, cpf);
        this.specialty = specialty;
    }
}