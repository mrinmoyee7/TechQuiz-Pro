import { Component, Input, OnInit } from '@angular/core';
import { EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-pdf-view-modal',
  templateUrl: './pdf-view-modal.component.html',
  styleUrls: ['./pdf-view-modal.component.css']
})
export class PdfViewModalComponent implements OnInit {




  @Output() back = new EventEmitter<void>();
  @Output() closeModalEvent = new EventEmitter<void>();
  @Input() pdfUrl: string;

  constructor() { }



  goBack() {
    this.back.emit();
  }

  closeModal() {
    this.closeModalEvent.emit();
  }

  ngOnInit(): void {
  }


}
