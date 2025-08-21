import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { Hero } from '../../components/hero/hero';
import { Services } from '../../components/services/services';
import { Portfolio } from '../../components/portfolio/portfolio';
import { About } from '../../components/about/about';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-home',
  imports: [Header, Hero, Services, Portfolio, About, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
