export class DomHandler{
    static updateListPatient(patients){
        const select = document.getElementById("selectPatient");
        select.innerHTML = `<option value="">--Select a patient--</option>`;
        patients.forEach(patient => {
            const option = document.createElement("option");
            option.value = patient.name;
            option.textContent = patient.name;
            select.appendChild(option); 
        });
    }

    static updateListDoctor(doctors){
        const select = document.getElementById("selectDoctor");
        select.innerHTML = `<option value="">--Select a doctor--</option>`;
        doctors.forEach(doctor => {
            const option = document.createElement("option");
            option.value = doctor.name;
            option.textContent = doctor.name;
            select.appendChild(option); 
        });
    }


}