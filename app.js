let jobDailyPrice = {
    Developer: 70000,
    Architect: 50000,
    Designer: 52000,
    Electricist: 55000,
    Account: 60000,
    Administrator: 68000
}

const userName = document.getElementById('name')
const daysWorked = document.getElementById('input-days')
const id = document.getElementById('input-id')
const job = document.getElementById('job')
const gender = document.getElementById('gender')

const payrollContainer = document.querySelector('.payroll-container')
const loginContainer = document.querySelector('.container')
const resultsContainer = document.querySelector('.payroll-results')

const priceOut = document.getElementById('res-price')
const daysOut = document.getElementById('res-days')
const nameOut = document.getElementById('res-name')
const idOut = document.getElementById('res-id')
const genderOut = document.getElementById('res-gender')
const jobOut = document.getElementById('res-job')
const totalPay = document.getElementById('res-total')

const btnExit = document.getElementById('btn-exit')
const btnLogin = document.getElementById('btn-login')
const btnCalculate = document.getElementById('btn-calculate-payroll')
const btnBack = document.getElementById('btn-back')

btnLogin.addEventListener('click', () => {

    if (password.value == 123 && userName.value) {

        Swal.fire({
            position: "center",
            icon: "success",
            title: "Login Succesful",
            showConfirmButton: false,
            timer: 900
        })

        payrollContainer.style.display = 'flex'
        loginContainer.style.display = 'none'

    } else {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
            buttonsStyling: false
        })
    }
})

btnExit.addEventListener('click', () => {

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
        confirmButtonText: "Yes, exit!",
        cancelButtonText: "No, cancel!",
        reverseButtons: true

    }).then((result) => {
        if (result.isConfirmed) {

            swalWithBootstrapButtons.fire({
                title: "Exit!",
                text: "Your payroll register has been closed.",
                icon: "success"
            })

            loginContainer.style.display = 'block'
            payrollContainer.style.display = 'none'

            document.getElementById('name').value = ''
            document.getElementById('password').value = ''
            document.getElementById('input-id').value = ''
            document.getElementById('input-days').value = ''

        } else if (result.dismiss === Swal.DismissReason.cancel) {
            swalWithBootstrapButtons.fire({
                title: "Cancelled",
                text: "Your payroll is safe :)",
                icon: "error"
            })
        }
    })

})


btnCalculate.addEventListener('click', function () {
    Swal.fire({
        title: "Do you want to calculate your pay?",
        ext: "You will be able to see your pay!",
        icon: "info",
        buttonsStyling: false,
        showCancelButton: true,
        confirmButtonText: "Yes, calculate it!"
    }).then((result) => {
        if (result.isConfirmed) {

            if(daysWorked.value > 1 && daysWorked.value <= 31 && id.value){

                nameOut.textContent = userName.value
                idOut.textContent = id.value
                jobOut.textContent = job.value
                genderOut.textContent = gender.value

                if (jobDailyPrice[job.value]) {
                    priceOut.textContent = jobDailyPrice[job.value]
                } else {
                    priceOut.textContent = 0; 
                }
                daysOut.textContent = daysWorked.value        
                calculatePayroll(jobDailyPrice[job.value],daysWorked.value)

                resultsContainer.style.display = 'block'
                payrollContainer.style.display = 'none'

            }else{
                Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Something went wrong!",
                buttonsStyling: false
                })
            }
        }
    })

})

btnBack.addEventListener('click', ()=>{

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
        confirmButtonText: "Yes, coming back!",
        cancelButtonText: "No, cancel!",
        reverseButtons: true

    }).then((result) => {
        if (result.isConfirmed) {

            swalWithBootstrapButtons.fire({
                title: "Coming back!",
                text: "You have come back",
                icon: "success",
                showConfirmButton: false,
                timer: 1300
            })
            
            document.getElementById('input-id').value = ''
            document.getElementById('input-days').value = ''

            payrollContainer.style.display = 'flex'
            resultsContainer.style.display = 'none'
        }
    })

})

function calculatePayroll(price,days){


    let total = 0

    total = (days * price)
    totalPay.textContent = total

}
