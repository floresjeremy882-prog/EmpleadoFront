import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {
  private http = inject(HttpClient);
  // IMPORTANTE: Mañana verifica que este puerto coincida con tu Visual Studio
  private apiUrl = 'http://localhost:5174/api/Empleado'; 

  getEmpleados(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}