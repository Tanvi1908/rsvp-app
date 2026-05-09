import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [CommonModule,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


  protected readonly title = signal('Palaksh');

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly attending = signal('Yes, ready to play!');
  protected readonly response = signal('');
  protected readonly shout = signal('');
  protected readonly showHostDetails = signal(false);

  protected readonly hostName = 'Tanvi Manish Kulkarni';
  protected readonly hostContact = 'tmk.kr2013@gmail.com';
  protected readonly hostPhone = '+1 (908) 549-1243'



  protected submitRsvp(): void {
    debugger;
    const guestName = this.name().trim();
    const guestEmail = this.email().trim();

    if (!guestName || !guestEmail) {
      debugger;
      this.response.set('Please enter your name and email before sending your RSVP.');
      this.shout.set('⚠️ RSVP incomplete');
      return;
    }

    this.response.set(`${guestName}, your RSVP is sent! You selected “${this.attending()}”.`);
    this.shout.set('🎉 Host has been notified and is excited to see you!');
    this.showHostDetails.set(true);

    setTimeout(() => {
      this.shout.set('');
    }, 6000);
  }


}
