import { Component, Input, OnInit } from '@angular/core';
import { ApexAxisChartSeries, ApexChart, ApexDataLabels, ApexPlotOptions, ApexYAxis, ApexXAxis, ApexFill, ApexTooltip, ApexStroke, ApexLegend, ApexNonAxisChartSeries, ApexResponsive, ApexTheme, ApexTitleSubtitle } from 'ng-apexcharts';
import { DashboardService } from 'src/app/service/dashboard.firebase.service';

@Component({
  selector: 'app-dashboard-polar',
  templateUrl: './dashboard-polar.component.html',
  styleUrls: ['./dashboard-polar.component.css']
})
export class DashboardPolarComponent implements OnInit {
 
  @Input() series ?: number[];
 
  chartOptions: Partial<ChartOptions>;

  constructor(private dashboardService : DashboardService) {
    this.chartOptions = {
        series: [25, 15],
        chart: {
          width: "422px",
          height : '600px',
          type: "pie",
          offsetX: -35
        },
        labels: [
           "Job",
           "Services" ],
        theme: {
          monochrome: {
            enabled: false
          }
        },
        responsive: [
          {
            breakpoint: 400,
            options: {
              chart: {
                width: 430
              },
              legend: {
                position: "bottom"
              }
            }
          }
        ]
      };

   }

  ngOnInit() {
   
  }

}
export type ChartOptions = {
    series: ApexNonAxisChartSeries;
    chart: ApexChart;
    responsive: ApexResponsive[];
    labels: any[];
    theme: ApexTheme;
    title: ApexTitleSubtitle;
  };