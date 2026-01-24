let pricePerDay = 0

const userName = document.getElementById('name')
const daysWorked = document.getElementById('input-days')
const id = document.getElementById('input-id')
const job = document.getElementById('job')
const gender = document.getElementById('gender')

const payrollContainer = document.querySelector('.payroll-container')
const loginContainer = document.querySelector('.container')
const resultsContainer = document.querySelector('.payroll-results')

const priceOut = document.getElementById('price-day')
const nameOut = document.getElementById('res-name')
const idOut = document.getElementById('res-id')
const genderOut = document.getElementById('res-gender')
const jobOut = document.getElementById('res-job')

const btnExit = document.getElementById('btn-exit')
const btnLogin = document.getElementById('btn-login')
const btnCalculate = document.getElementById('btn-calculate-payroll')

btnLogin.addEventListener('click', ()=>{

    if(password.value == 123 && userName.value){

        Swal.fire({
            position: "center",
            icon: "success",
            title: "Login Succesful",
            showConfirmButton: false,
            timer: 900
        })

        payrollContainer.style.display = 'flex'
        loginContainer.style.display = 'none'
        priceOut.textContent = pricePerDay

    }else{
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
            buttonsStyling: false
        })
    }
})

btnExit.addEventListener('click', () =>{

    const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
        confirmButton: "btn btn-success",
        cancelButton: "btn btn-danger"
    },
    buttonsStyling: false
    })

    swalWithBootstrapButtons.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
        reverseButtons: true

        }).then((result) => {
            if (result.isConfirmed) {

            swalWithBootstrapButtons.fire({
            title: "Deleted!",
            text: "Your payroll has been deleted.",
            icon: "success"
            })

            loginContainer.style.display = 'block'
            payrollContainer.style.display = 'none'

            document.getElementById('name').value = ''
            document.getElementById('password').value = ''
            document.getElementById('input-id').value = ''
            document.getElementById('input-days').value = ''

            } else if (result.dismiss === Swal.DismissReason.cancel){
            swalWithBootstrapButtons.fire({
            title: "Cancelled",
            text: "Your payroll is safe :)",
            icon: "error"
        })
    }
    })
    
})

btnCalculate.addEventListener('click', () =>{

    Swal.fire({
        title: "Do you want to calculate your pay?",
        text: "You will be able to see your pay!",
        icon: "info",
        buttonsStyling: false,
        showCancelButton: true,
        confirmButtonText: "Yes, calculate it!"
        }).then((result) => {
            if (result.isConfirmed) {

                payrollContainer.style.display = 'none'
                resultsContainer.style.display = 'block'

                nameOut.textContent = userName.value
                idOut.textContent = id.value
                jobOut.textContent = job.value
                genderOut.textContent = gender.value

                Swal.fire({
                    buttonsStyling: false,
                    title: "Calculated",
                    text: "Your payroll has been calculated.",
                    icon: "success"
                })
            } 
    })

})

function calculatePayroll(){

}
