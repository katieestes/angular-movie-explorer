import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { bootstrapSearch } from '@ng-icons/bootstrap-icons';
import { provideIcons } from '@ng-icons/core';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  providers: [
    provideIcons({
      bootstrapSearch,
    }),
  ],
})
export class HeaderComponent {}
