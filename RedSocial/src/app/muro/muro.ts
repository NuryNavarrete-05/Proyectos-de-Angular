import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Comment {
  id: number;
  text: string;
  likes: number;
  timestamp: Date;
}

interface Item {
  id: number;
  price: string;
  desc: string;
  location: string;
  img: string;
  likes: number;
  comments: Comment[];
}

@Component({
  selector: 'app-muro',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './muro.html',
  styleUrls: ['./muro.css']
})
export class MuroComponent {
  constructor(private router: Router) { }

  irPerfil() {
    this.router.navigate(['/perfil']);
  }

  irDetalle() {
    this.router.navigate(['/detalle']);
  }

  
  items: Item[] = [
    {
      id: 1,
      price: '$7,500',
      desc: 'Uñas Elegantes',
      location: 'Bogotá',
      img: 'https://i.pinimg.com/originals/d8/96/da/d896da95ea6a660cdbb19297136e4f90.jpg',
      likes: 0,
      comments: []
    },
    {
      id: 2,
      price: '$7,500',
      desc: 'Uñas Casual',
      location: 'Bogotá',
      img: 'https://i.pinimg.com/236x/64/40/cc/6440cc669c6d51c8afdca7a8bbbda857.jpg',
      likes: 0,
      comments: []
    },
    {
      id: 3,
      price: '$7,500',
      desc: 'Uñas Casual',
      location: 'Bogotá',
      img: 'https://i.pinimg.com/236x/87/c3/20/87c3205df00c2acfecb6462677b8eda1.jpg',
      likes: 0,
      comments: []
    },
    {
      id: 4,
      price: '$4,500',
      desc: 'Uñas Elegantes',
      location: 'Bogotá',
      img: 'https://img.kwcdn.com/product/Fancyalgo/VirtualModelMatting/117cdc595fe1c2e054fb67c84183910c.jpg',
      likes: 0,
      comments: []
    }
  ];


  newComments: { [key: number]: string } = {};


  incrementItemLikes(itemId: number) {
    const item = this.items.find(i => i.id === itemId);
    if (item) {
      item.likes++;
    }
  }

  addComment(itemId: number) {
    const commentText = this.newComments[itemId]?.trim();
    if (!commentText) return;

    const item = this.items.find(i => i.id === itemId);
    if (item) {
      const newComment: Comment = {
        id: Date.now(),
        text: commentText,
        likes: 0,
        timestamp: new Date()
      };
      
      item.comments.push(newComment);
      this.newComments[itemId] = '';
    }
  }


  incrementCommentLikes(itemId: number, commentId: number) {
    const item = this.items.find(i => i.id === itemId);
    if (item) {
      const comment = item.comments.find(c => c.id === commentId);
      if (comment) {
        comment.likes++;
      }
    }
  }


  
  formatDate(date: Date): string {
    return date.toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

 
  hasLikes(item: Item): boolean {
    return item.likes > 0;
  }

 
  commentHasLikes(comment: Comment): boolean {
    return comment.likes > 0;
  }
}