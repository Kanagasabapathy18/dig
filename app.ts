import { ChangeDetectionStrategy, Component, inject, PLATFORM_ID, afterNextRender } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface CourseCard {
  id: number;
  title: string;
  icon: string;
  details: string[];
}

interface ServiceCard {
  title: string;
  icon: string;
  description: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [CommonModule, MatIconModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private platformId = inject(PLATFORM_ID);

  courses: CourseCard[] = [
    {
      id: 1,
      title: 'Canva Pro Designing',
      icon: 'brush',
      details: [
        '50+ editable social media templates',
        'Branding kit setup & usage',
        'Making attention-grabbing headlines',
        'Designing portfolio posts that convert'
      ]
    },
    {
      id: 2,
      title: 'CapCut Masterclass',
      icon: 'movie_filter',
      details: [
        'Professional transitions & effects',
        'Adding hooks to retain viewers',
        'Copyright-free audio sourcing',
        'Viral editing tricks for Reels/TikTok'
      ]
    },
    {
      id: 3,
      title: 'Meta Ads Setup',
      icon: 'ads_click',
      details: [
        'Pixel installation & tracking',
        'Audience targeting strategy',
        'Creating high-converting ad creatives',
        'Budget optimization techniques'
      ]
    },
    {
      id: 4,
      title: 'Social Media Boosting',
      icon: 'rocket_launch',
      details: [
        'Organic engagement strategies',
        'Scheduling tools & automation',
        'Caption writing that sells',
        'Auditing profiles for maximum growth'
      ]
    }
  ];

  services: ServiceCard[] = [
    { title: 'SEO Optimization', icon: 'search', description: 'Rank higher on Google and drive organic traffic to your business.' },
    { title: 'Social Media Marketing', icon: 'share', description: 'Build a loyal community and engage with your audience effectively.' },
    { title: 'Paid Advertising', icon: 'campaign', description: 'Targeted ad campaigns on Meta and Google for instant ROI.' },
    { title: 'Web Development', icon: 'code', description: 'Fast, secure, and responsive websites that convert visitors.' },
    { title: 'Content Creation', icon: 'article', description: 'High-quality blogs, videos, and graphics that tell your story.' },
    { title: 'Lead Generation', icon: 'filter_alt', description: 'Strategies to capture high-quality leads for your sales team.' }
  ];

  constructor() {
    // Security measures: Disable right-click, F12, Ctrl+U
    // Note: This is client-side only and can be bypassed by knowledgeable users,
    // but fulfills the requirement to "protect IP" at a basic level.
    
    afterNextRender(() => {
        if (isPlatformBrowser(this.platformId)) {
            this.disableDeveloperTools();
        }
    });
  }

  private disableDeveloperTools() {
    document.addEventListener('contextmenu', (e) => e.preventDefault());

    document.addEventListener('keydown', (e) => {
      // Disable F12
      if (e.key === 'F12') {
        e.preventDefault();
      }
      // Disable Ctrl+U (View Source)
      if (e.ctrlKey && e.key.toLowerCase() === 'u') {
        e.preventDefault();
      }
      // Disable Ctrl+Shift+I (DevTools)
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'i') {
        e.preventDefault();
      }
      // Disable Ctrl+Shift+C (Inspect Element)
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
      }
      // Disable Ctrl+Shift+J (Console)
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'j') {
        e.preventDefault();
      }
    });
  }
}
