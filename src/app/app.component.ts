import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { PersonService } from './person.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Lunch Order';
  homeBody = 'Home Page';
  currentUserName = '';

  constructor(private auth: AuthService, private router: Router, private personService: PersonService) {}

  ngOnInit(): void {
    this.auth.user$.subscribe(username => {
      this.currentUserName = username || '';
      if (username) {
        this.personService.getPersons().subscribe(persons => {
          if (this.auth.getUsername() !== username) { return; }
          const current = persons.find(person => person.username === username);
          if (current) {
            this.currentUserName = current.name;
          }
        });
      }
    });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
