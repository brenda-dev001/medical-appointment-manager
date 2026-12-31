import {Patient} from "./Patient.js";
import { Doctor } from "./Doctor.js";
import { DomHandler } from "./DomHandler.js";

let doctors = [];
let patients = [];

async function loadData() {
    
    try{
        const doctorResponse = await fetch("./data/doctors.json");
        const dataDoctors = await doctorResponse.json();

        doctors = dataDoctors.map(({name, age, cpf, specialty}) => new Doctor(name, age, cpf, specialty));

        const patientResponse = await fetch("./data/patients.json");
        const dataPatients = await patientResponse.json();

        patients = dataPatients.map(({name, age, cpf}) => new Patient(name, age, cpf));

        DomHandler.updateListPatient(patients);
        DomHandler.updateListDoctor(doctors);
    }catch(error){
        console.error(`Error updating data.`, error);
    }

}

loadData();
