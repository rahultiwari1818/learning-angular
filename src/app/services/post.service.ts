import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private posts = [
    { id: 1, title: 'Angular Basics', content: 'Learn Angular step by step with standalone components.' },
    { id: 2, title: 'Routing in Angular', content: 'Use Angular Router to navigate between pages without reloads.' },
    { id: 3, title: 'Services & Dependency Injection', content: 'Share data and logic across components with services.' }
  ];

  getPosts() {
    return this.posts;
  }

  getPostById(id: number) {
    return this.posts.find(post => post.id === id);
  }
}
