import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TranscribeService {
  constructor(private http: HttpClient) {}

  uploadAudio(formData: FormData): Observable<string> {
    return this.http.post('http://localhost:8000/transcribe', formData, {
      responseType: 'text' // <--- importante
    });
  }
}
