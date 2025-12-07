import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface Planet {
  sign: string;
  degree: number;
}

interface Chart {
  id: number;
  name: string;
  birthDate: string;
  birthTime: string;
  birthLocation: string;
  sunSign: string;
  moonSign: string;
  risingSign: string;
  planets: {
    sun: Planet;
    moon: Planet;
    mercury: Planet;
    venus: Planet;
    mars: Planet;
  };
}

@Component({
  selector: 'app-task1',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="task1-container">
      <h2>Astrological Charts</h2>
      
      <!-- Loading State -->
      <div *ngIf="isLoading" class="loading">
        <div class="spinner"></div>
        <p>Loading charts...</p>
      </div>

      <div *ngIf="error && !isLoading" class="error">
        <h3>Error Loading Charts</h3>
        <p>{{ error }}</p>
        <button (click)="loadCharts()" class="retry-button">Retry</button>
      </div>

      <!-- Charts Display -->
      <div *ngIf="!isLoading && !error && charts.length > 0" class="charts-grid">
        <div *ngFor="let chart of charts" class="chart-card">
          <div class="chart-header">
            <h3>{{ chart.name }}</h3>
          </div>
          
          <div class="chart-body">
            <div class="birth-info">
              <div class="info-item">
                <span class="label">Birth Date:</span>
                <span class="value">{{ chart.birthDate }}</span>
              </div>
              <div class="info-item">
                <span class="label">Birth Time:</span>
                <span class="value">{{ chart.birthTime }}</span>
              </div>
              <div class="info-item">
                <span class="label">Location:</span>
                <span class="value">{{ chart.birthLocation }}</span>
              </div>
            </div>

            <div class="signs-section">
              <h4>Signs</h4>
              <div class="signs-grid">
                <div class="sign-item">
                  <span class="sign-label">Sun</span>
                  <span class="sign-value">{{ chart.sunSign }}</span>
                </div>
                <div class="sign-item">
                  <span class="sign-label">Moon</span>
                  <span class="sign-value">{{ chart.moonSign }}</span>
                </div>
                <div class="sign-item">
                  <span class="sign-label">Rising</span>
                  <span class="sign-value">{{ chart.risingSign }}</span>
                </div>
              </div>
            </div>

            <div class="planets-section">
              <h4>Planets</h4>
              <div class="planets-list">
                <div class="planet-item">
                  <span class="planet-name">Sun</span>
                  <span class="planet-position">{{ chart.planets.sun.sign }} {{ chart.planets.sun.degree }}°</span>
                </div>
                <div class="planet-item">
                  <span class="planet-name">Moon</span>
                  <span class="planet-position">{{ chart.planets.moon.sign }} {{ chart.planets.moon.degree }}°</span>
                </div>
                <div class="planet-item">
                  <span class="planet-name">Mercury</span>
                  <span class="planet-position">{{ chart.planets.mercury.sign }} {{ chart.planets.mercury.degree }}°</span>
                </div>
                <div class="planet-item">
                  <span class="planet-name">Venus</span>
                  <span class="planet-position">{{ chart.planets.venus.sign }} {{ chart.planets.venus.degree }}°</span>
                </div>
                <div class="planet-item">
                  <span class="planet-name">Mars</span>
                  <span class="planet-position">{{ chart.planets.mars.sign }} {{ chart.planets.mars.degree }}°</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="!isLoading && !error && charts.length === 0" class="empty-state">
        <p>No charts found</p>
      </div>
    </div>
  `,
  styles: [`
    .task1-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }

    h2 {
      color: #2c3e50;
      margin-bottom: 2rem;
      font-size: 2rem;
    }

    .loading {
      text-align: center;
      padding: 3rem;
    }

    .spinner {
      border: 4px solid #f3f3f3;
      border-top: 4px solid #3498db;
      border-radius: 50%;
      width: 50px;
      height: 50px;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .error {
      background: #fee;
      border: 2px solid #fcc;
      border-radius: 8px;
      padding: 2rem;
      text-align: center;
    }

    .error h3 {
      color: #c33;
      margin-bottom: 1rem;
    }

    .retry-button {
      background: #3498db;
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 6px;
      cursor: pointer;
      font-size: 1rem;
      margin-top: 1rem;
      transition: background 0.3s;
    }

    .retry-button:hover {
      background: #2980b9;
    }

    .charts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 2rem;
      margin-top: 2rem;
    }

    .chart-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .chart-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
    }

    .chart-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem;
    }

    .chart-header h3 {
      margin: 0;
      font-size: 1.5rem;
    }

    .chart-body {
      padding: 1.5rem;
    }

    .birth-info {
      background: #f8f9fa;
      border-radius: 8px;
      padding: 1rem;
      margin-bottom: 1.5rem;
    }

    .info-item {
      display: flex;
      justify-content: space-between;
      padding: 0.5rem 0;
      border-bottom: 1px solid #e9ecef;
    }

    .info-item:last-child {
      border-bottom: none;
    }

    .label {
      font-weight: 500;
      color: #666;
    }

    .value {
      color: #2c3e50;
    }

    .signs-section {
      margin-bottom: 1.5rem;
    }

    .signs-section h4 {
      color: #2c3e50;
      margin-bottom: 1rem;
      font-size: 1.1rem;
    }

    .signs-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }

    .sign-item {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      color: white;
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
    }

    .sign-label {
      display: block;
      font-size: 0.9rem;
      margin-bottom: 0.5rem;
      opacity: 0.9;
    }

    .sign-value {
      display: block;
      font-weight: bold;
      font-size: 1.1rem;
    }

    .planets-section h4 {
      color: #2c3e50;
      margin-bottom: 1rem;
      font-size: 1.1rem;
    }

    .planets-list {
      background: #f8f9fa;
      border-radius: 8px;
      padding: 1rem;
    }

    .planet-item {
      display: flex;
      justify-content: space-between;
      padding: 0.75rem;
      border-bottom: 1px solid #e9ecef;
      transition: background 0.2s;
    }

    .planet-item:hover {
      background: #e9ecef;
    }

    .planet-item:last-child {
      border-bottom: none;
    }

    .planet-name {
      font-weight: 500;
      color: #495057;
    }

    .planet-position {
      color: #6c757d;
      font-family: monospace;
    }

    .empty-state {
      text-align: center;
      padding: 3rem;
      color: #999;
      background: #f5f5f5;
      border-radius: 8px;
    }

    @media (max-width: 768px) {
      .task1-container {
        padding: 1rem;
      }

      .charts-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .signs-grid {
        grid-template-columns: 1fr;
      }

      h2 {
        font-size: 1.5rem;
      }
    }
  `]
})
export class Task1Component implements OnInit {
  charts: Chart[] = [];
  isLoading = false;
  error: string | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadCharts();
  }

  loadCharts() {
    this.isLoading = true;
    this.error = null;

    this.http.get<Chart[]>('/api/charts').subscribe({
      next: (data) => {
        this.charts = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Unable to load charts. Please try again.';
        this.isLoading = false;
        console.error('Error:', err);
      }
    });
  }
}

