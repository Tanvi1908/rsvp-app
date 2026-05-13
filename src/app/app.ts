import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import emailjs from '@emailjs/browser';
import { Notification } from './notification';
//import { environment } from './environments/environment';
import { environment } from './environments/environment';


@Component({
  standalone: true,
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {


  protected readonly title = signal('Birthday Bash 🎉');
  protected readonly invitationDate = '23 May 2026';
  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly guests = signal(0);
  protected readonly attending = signal('Yes, ready to play!');
  protected readonly response = signal('');
  protected readonly shout = signal('');
  protected readonly showHostDetails = signal(false);
  protected readonly hostName = 'Tanvi Manish Kulkarni';
  protected readonly hostContact = 'tmk.kr2013@gmail.com';
  protected readonly hostPhone = '+1 (908) 549-1243'

  protected readonly showNotifications = signal(false);
  protected readonly notificationCount = signal(0);
  protected readonly notifications = signal<Notification[]>([]);

  //prevent duplicate
  protected readonly loading = signal(false);

  // Toggle notifications panel
  protected toggleNotifications(): void {

    this.showNotifications.set(
      !this.showNotifications()
    );
  }

  protected submitRsvp(): void {
    debugger;
    const guestName = this.name().trim();
    const guestEmail = this.email().trim().toLowerCase();
    const guestCount = this.guests();
    const rsvpDeadline = new Date('2026-05-23T23:59:59');
    const today = new Date();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const current = this.notifications();

    // prevent duplicate
    const alreadySubmitted = this.notifications();


    // // Email validation
    if (!emailPattern.test(guestEmail)) {

      this.response.set(
        '❌ Please enter a valid email address.'
      );

      this.shout.set('Invalid email format');
      return;
    }

    // RSVP closing date: 23 May 2026

    if (today > rsvpDeadline) {
      this.response.set('Sorry, the RSVP deadline has passed. We hope to see you at the next event!');
      this.shout.set('⏰ RSVP closed');
      return;
    }

    // Required fields || guestCount <= 0
    if (!guestName || !guestEmail) {
      debugger;
      this.response.set('Please enter your name, email, and the number of guests before sending your RSVP.');
      this.shout.set('⚠️ RSVP incomplete');
      return;

    }

    // EmailJS params
    const templateParams = {
      guest_name: guestName,
      guest_email: guestEmail,
      guest_count: guestCount,
      attendance: this.attending(),
      // message: `${guestName} has RSVP'd for the party!`
    };
    // Send email 

    emailjs.send(
      environment.emailService,
      environment.emailTemplate,
      templateParams,
      environment.emailJsPublicKey
      // 'service_45utgdg',
      // 'template_4pp12dj',
      // templateParams,
      // '8lgc692FyIvYU6rEr'
    )

      .then(() => {

        this.response.set(
          `${guestName}, your RSVP is sent! 🎉`
        );

        this.shout.set(
          'Host has been notified and is excited to see you!'
        );

        this.showHostDetails.set(true);

        // Add notification

        this.notifications.set([
          {
            name: guestName,
            guests: guestCount,
            //email: guestEmail,
            response: this.attending()
          },
          ...current
        ]);

        this.notificationCount.set(
          this.notifications().length
        );
      })

      // notAttending



      .catch((error) => {
        console.error('Email send failed:', error);
        this.response.set(
          '❌ Failed to send RSVP. Please try again.'
        );
        this.shout.set('Email sending failed');
      });

    // this.response.set(`${guestName}, your RSVP is sent! You selected “${this.attending()}”.`);
    // this.shout.set('🎉 Host has been notified and is excited to see you!');
    // this.showHostDetails.set(true);




    setTimeout(() => {
      this.shout.set('');
    }, 6000);
  }






}