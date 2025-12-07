import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface ChartResult {
  id: number;
  name: string;
  birthDate: string;
  birthTime: string;
  birthLocation: string;
  sunSign: string;
  moonSign: string;
  risingSign: string;
  planets: {
    sun: { sign: string; degree: number };
    moon: { sign: string; degree: number };
    mercury: { sign: string; degree: number };
    venus: { sign: string; degree: number };
    mars: { sign: string; degree: number };
  };
}

@Component({
  selector: 'app-task2',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="task2-container">
      <h2>Birth Chart Calculator</h2>
      
      <div class="content-wrapper">
        <!-- Form Section -->
        <div class="form-section">
          <form [formGroup]="chartForm" (ngSubmit)="onSubmit()" class="chart-form">
            <div class="form-group">
              <label for="birthDate">
                Birth Date <span class="required">*</span>
              </label>
              <input 
                type="date" 
                id="birthDate" 
                formControlName="birthDate"
                class="form-control"
                [class.invalid]="isFieldInvalid('birthDate')"
              />
              <div *ngIf="isFieldInvalid('birthDate')" class="error-message">
                Birth date is required
              </div>
            </div>

            <div class="form-group">
              <label for="birthTime">
                Birth Time <span class="required">*</span>
              </label>
              <input 
                type="time" 
                id="birthTime" 
                formControlName="birthTime"
                class="form-control"
                [class.invalid]="isFieldInvalid('birthTime')"
              />
              <div *ngIf="isFieldInvalid('birthTime')" class="error-message">
                Birth time is required
              </div>
            </div>

            <div class="form-group">
              <label for="birthLocation">
                Birth Location <span class="required">*</span>
              </label>
              <input 
                type="text" 
                id="birthLocation" 
                formControlName="birthLocation"
                placeholder="e.g., New York, NY"
                class="form-control"
                [class.invalid]="isFieldInvalid('birthLocation')"
              />
              <div *ngIf="isFieldInvalid('birthLocation')" class="error-message">
                Birth location is required
              </div>
            </div>

            <button 
              type="submit" 
              class="submit-button"
              [disabled]="isLoading || chartForm.invalid"
            >
              <span *ngIf="!isLoading">Calculate Chart</span>
              <span *ngIf="isLoading">
                <span class="spinner-small"></span> Calculating...
              </span>
            </button>
          </form>
        </div>

        <div *ngIf="successMessage" class="success-message">
          <h3>{{ successMessage }}</h3>
        </div>

        <div *ngIf="errorMessage" class="error-banner">
          <h3>Error</h3>
          <p>{{ errorMessage }}</p>
        </div>

        <div *ngIf="result && !isLoading" class="result-section">
          <h3 class="result-title">Your Chart</h3>
          
          <div class="result-card">
            <div class="result-header">
              <h4>{{ result.name }}</h4>
            </div>

            <div class="result-body">
              <div class="birth-details">
                <h5>Birth Details</h5>
                <div class="detail-grid">
                  <div class="detail-item">
                    <span class="detail-label">Date:</span>
                    <span class="detail-value">{{ result.birthDate }}</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Time:</span>
                    <span class="detail-value">{{ result.birthTime }}</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Location:</span>
                    <span class="detail-value">{{ result.birthLocation }}</span>
                  </div>
                </div>
              </div>

              <div class="core-signs">
                <h5>Core Signs</h5>
                <div class="signs-display">
                  <div class="sign-box sun">
                    <div class="sign-name">Sun</div>
                    <div class="sign-result">{{ result.sunSign }}</div>
                  </div>
                  <div class="sign-box moon">
                    <div class="sign-name">Moon</div>
                    <div class="sign-result">{{ result.moonSign }}</div>
                  </div>
                  <div class="sign-box rising">
                    <div class="sign-name">Rising</div>
                    <div class="sign-result">{{ result.risingSign }}</div>
                  </div>
                </div>
              </div>

              <div class="planetary-positions">
                <h5>Planets</h5>
                <div class="planets-grid">
                  <div class="planet-card">
                    <span class="planet-label">Sun</span>
                    <span class="planet-data">{{ result.planets.sun.sign }} {{ result.planets.sun.degree }}°</span>
                  </div>
                  <div class="planet-card">
                    <span class="planet-label">Moon</span>
                    <span class="planet-data">{{ result.planets.moon.sign }} {{ result.planets.moon.degree }}°</span>
                  </div>
                  <div class="planet-card">
                    <span class="planet-label">Mercury</span>
                    <span class="planet-data">{{ result.planets.mercury.sign }} {{ result.planets.mercury.degree }}°</span>
                  </div>
                  <div class="planet-card">
                    <span class="planet-label">Venus</span>
                    <span class="planet-data">{{ result.planets.venus.sign }} {{ result.planets.venus.degree }}°</span>
                  </div>
                  <div class="planet-card">
                    <span class="planet-label">Mars</span>
                    <span class="planet-data">{{ result.planets.mars.sign }} {{ result.planets.mars.degree }}°</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button (click)="resetForm()" class="reset-button">
            Calculate Another
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .task2-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 2rem;
    }

    h2 {
      color: #2c3e50;
      margin-bottom: 2rem;
      font-size: 2rem;
    }

    .content-wrapper {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .form-section {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .chart-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    label {
      font-weight: 600;
      color: #2c3e50;
      margin-bottom: 0.5rem;
      font-size: 1rem;
    }

    .required {
      color: #e74c3c;
    }

    .form-control {
      padding: 0.75rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s, box-shadow 0.3s;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .form-control.invalid {
      border-color: #e74c3c;
    }

    .error-message {
      color: #e74c3c;
      font-size: 0.875rem;
      margin-top: 0.5rem;
    }

    .submit-button {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 1rem 2rem;
      border-radius: 8px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
      margin-top: 1rem;
    }

    .submit-button:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(102, 126, 234, 0.3);
    }

    .submit-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .spinner-small {
      display: inline-block;
      width: 16px;
      height: 16px;
      border: 3px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      vertical-align: middle;
      margin-right: 0.5rem;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .success-message {
      background: #d4edda;
      border: 2px solid #c3e6cb;
      color: #155724;
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
    }

    .success-message h3 {
      margin: 0;
    }

    .error-banner {
      background: #f8d7da;
      border: 2px solid #f5c6cb;
      color: #721c24;
      padding: 1.5rem;
      border-radius: 8px;
      text-align: center;
    }

    .error-banner h3 {
      margin: 0 0 0.5rem 0;
    }

    .error-banner p {
      margin: 0;
    }

    .result-section {
      animation: fadeIn 0.5s ease-in;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .result-title {
      color: #2c3e50;
      font-size: 1.8rem;
      margin-bottom: 1.5rem;
      text-align: center;
    }

    .result-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      margin-bottom: 1.5rem;
    }

    .result-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem;
      text-align: center;
    }

    .result-header h4 {
      margin: 0;
      font-size: 1.5rem;
    }

    .result-body {
      padding: 2rem;
    }

    .result-body h5 {
      color: #2c3e50;
      margin-bottom: 1rem;
      font-size: 1.2rem;
    }

    .birth-details {
      background: #f8f9fa;
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 2rem;
    }

    .detail-grid {
      display: grid;
      gap: 1rem;
    }

    .detail-item {
      display: flex;
      justify-content: space-between;
      padding: 0.75rem 0;
      border-bottom: 1px solid #e9ecef;
    }

    .detail-item:last-child {
      border-bottom: none;
    }

    .detail-label {
      font-weight: 600;
      color: #666;
    }

    .detail-value {
      color: #2c3e50;
    }

    .core-signs {
      margin-bottom: 2rem;
    }

    .signs-display {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1rem;
    }

    .sign-box {
      padding: 1.5rem;
      border-radius: 12px;
      text-align: center;
      color: white;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .sign-box.sun {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    }

    .sign-box.moon {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    }

    .sign-box.rising {
      background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
    }

    .sign-name {
      font-size: 0.9rem;
      opacity: 0.9;
      margin-bottom: 0.5rem;
    }

    .sign-result {
      font-size: 1.3rem;
      font-weight: bold;
    }

    .planets-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
    }

    .planet-card {
      background: #f8f9fa;
      padding: 1rem;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      transition: background 0.2s, transform 0.2s;
    }

    .planet-label {
      font-weight: 600;
      color: #495057;
    }

    .planet-data {
      color: #6c757d;
      font-family: monospace;
      font-size: 0.95rem;
    }

    .reset-button {
      width: 100%;
      background: #6c757d;
      color: white;
      border: none;
      padding: 1rem;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.3s;
    }

    .reset-button:hover {
      background: #5a6268;
    }

    @media (max-width: 768px) {
      .task2-container {
        padding: 1rem;
      }

      h2 {
        font-size: 1.5rem;
      }

      .form-section {
        padding: 1.5rem;
      }

      .signs-display {
        grid-template-columns: 1fr;
      }

      .planets-grid {
        grid-template-columns: 1fr;
      }

      .result-body {
        padding: 1rem;
      }
    }
  `]
})
export class Task2Component {
  chartForm: FormGroup;
  result: ChartResult | null = null;
  isLoading = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.chartForm = this.fb.group({
      birthDate: ['', Validators.required],
      birthTime: ['', Validators.required],
      birthLocation: ['', Validators.required]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.chartForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit() {
    if (this.chartForm.invalid) {
      Object.keys(this.chartForm.controls).forEach(key => {
        this.chartForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;
    this.successMessage = null;
    this.result = null;

    const formData = this.chartForm.value;

    this.http.post<ChartResult>('/api/charts/calculate', formData).subscribe({
      next: (response) => {
        this.result = response;
        this.isLoading = false;
        this.successMessage = 'Chart calculated successfully';
        setTimeout(() => {
          this.successMessage = null;
        }, 3000);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'Failed to calculate chart. Please try again.';
        console.error('Error:', err);
      }
    });
  }

  resetForm() {
    this.chartForm.reset();
    this.result = null;
    this.errorMessage = null;
    this.successMessage = null;
  }
}

