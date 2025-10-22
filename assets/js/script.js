document.addEventListener('DOMContentLoaded', function() {
    const donationForm = document.getElementById('donationForm');
    if (donationForm) {
        donationForm.addEventListener('submit', function(e) {
            e.preventDefault();
             
            const validationCode = validation();
            if(validationCode >= 0 && validationCode < 5){
                const alertPlaceOrder1 = document.getElementById('alertPlaceholder');
                const alert1 = document.createElement('div');
                alert1.className = 'alert alert-danger alert-dismissible fade show';
                alert1.role = 'alert';
                let errorMsg = '';
                switch(validationCode){
                    case 0:
                        errorMsg = 'Il campo nome è obbligatorio.';
                        break;
                    case 1:
                        errorMsg = 'L\'email non è valida.';
                        break;
                    case 2:
                        errorMsg = 'Il nome deve contenere solo lettere e spazi.';
                        break;
                    case 3:
                        errorMsg = 'L\'IBAN non è valido.';
                        break;
                    case 4:
                        errorMsg = 'L\'importo deve essere un numero.';
                        break;
                    default:
                        errorMsg = 'Errore di validazione.';
                }
                alert1.innerText = errorMsg;
                const closeBtn1 = document.createElement('button');
                closeBtn1.type = 'button';
                closeBtn1.className = 'btn-close';
                closeBtn1.setAttribute('aria-label', 'Close');
                closeBtn1.onclick = function() {
                    alert1.remove();
                };
                alert1.appendChild(closeBtn1);
                alertPlaceOrder1.appendChild(alert1);
                return;
            }
            

            generateJson();

            const name = document.getElementById('name').value;
            const amount = document.getElementById('amount').value;
            const gender = document.getElementById('gender').value;

            const alertPlaceholder = document.getElementById('alertPlaceholder');
            const successAlert = document.createElement('div');
            successAlert.className = 'alert alert-success alert-dismissible fade show';
            successAlert.role = 'alert';
            if(gender== 1 ){
                successAlert.innerText = `Grazie ${name} per la tua donazione di €${amount}! Sei fantastico!`;
            } else if(gender == 2 ){   
                successAlert.innerText = `Grazie ${name} per la tua donazione di €${amount}! Sei fantastica!`;
            }

            const closeBtn2 = document.createElement('button');
            closeBtn2.type = 'button';
            closeBtn2.className = 'btn-close';
            closeBtn2.setAttribute('aria-label', 'Close');
            closeBtn2.onclick = function() {
                successAlert.remove();
            };
            successAlert.appendChild(closeBtn2);
            if (alertPlaceholder) {
                alertPlaceholder.appendChild(successAlert);
            } else {
                console.warn('alertPlaceholder non trovato, impossibile mostrare alert di successo');
            }

            donationForm.reset();
        });
    }
});

function generateJson() {

    const name = document.getElementById('name').value;
    const gender = document.getElementById('gender').value;
    const email = document.getElementById('email').value;
    const amount = document.getElementById('amount').value;
    const iban = document.getElementById('iban').value;
    const message = document.getElementById('message').value;
 
    const oggettoForm = {
        name: name,
        email: email,
        amount: amount,
        iban: iban,
        message: message,
        gender: gender
    };

    console.log(oggettoForm);
    
    const fileJson = JSON.stringify(oggettoForm, null, 2);

    const blob = new Blob([fileJson], { type: 'text/plain' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'donazione.txt';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
}


function validation(){


    const email = document.getElementById('email').value.trim();
    const regexpEmail = new RegExp("[^]*?@[^]*?\.{1}[^]*");
    
    const Name = document.getElementById('name').value.trim();
    if(Name.length === 0){
        console.log("Nome vuoto");
        return 0;
    }
    const regexpName = new RegExp("^[a-zA-Z ]+$");

    const iban = document.getElementById('iban').value.toUpperCase().trim();

    const regexIban = new RegExp("^[A-Z]{2}[1-9]{2}[A-Z][0-9]{1,30}$");

    const ammount = document.getElementById('amount').value.trim();

    const regexAmmount = new RegExp("^[0-9]+$")

    if (!regexpEmail.test(email)) {
        console.log("Email non valida");
        return 1;
    }else if(!regexpName.test(Name)){
        console.log("Nome non valido");
        return 2;
    }else if(!regexIban.test(iban)){
        console.log("IBAN non valido");
        return 3;
    }else if (!regexAmmount.test(ammount)){
        console.log("Ammontare non valido");
        return 4;
    }else{
        console.log("Email valida");
        return 5;
    }

}

