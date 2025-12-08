import { FormGroup, FormControl, Validators } from "@angular/forms";

export class AuthModel {
    formLogin = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required])
    });
}
