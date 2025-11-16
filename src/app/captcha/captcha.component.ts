import { Component } from '@angular/core';

@Component({
  selector: 'app-captcha',
  templateUrl: './captcha.component.html',
  styleUrls: ['./captcha.component.css']
})
export class CaptchaComponent {
  captchaResolved: boolean = false;

  // Ta metoda uruchamia się, gdy reCAPTCHA zostanie rozwiązana
  onCaptchaResolved(response: string) {
    if (response) {
      this.captchaResolved = true;
      console.log("CAPTCHA rozwiązana, response: ", response);
      // Tutaj możesz dodać dodatkową logikę, np. wysłanie formularza
    }
  }

  // Wysłanie formularza po weryfikacji CAPTCHA
  submitForm() {
    if (this.captchaResolved) {
      console.log("Formularz może zostać wysłany.");
      // Wstaw logikę, np. wysyłanie danych na serwer
    } else {
      console.log("CAPTCHA nie została rozwiązana.");
    }
  }
}
