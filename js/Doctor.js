import { Person } from "./Person.js";

export class Doctor extends Person{
    constructor(name, age, cpf, specialty){
        super(name, age, cpf);
        this.specialty = specialty;
    }

    scheduleAppointment(patient, date){
        return new Promise((resolve ) => {
            setTimeout(
                () => resolve(
                    `appointment scheduled with ${this.name} for ${patient.name} in ${date}`
                ), 
                1000)
        })
    }
}