import { Component, Input, OnInit } from '@angular/core';
import { ApexChart, ApexDataLabels, ApexNonAxisChartSeries, ApexPlotOptions, ApexResponsive, ApexStroke, ApexTheme } from 'ng-apexcharts';

@Component({
  selector: 'app-dashboard-pie-chart',
  templateUrl: './dashboard-pie-chart.component.html',
  styleUrls: ['./dashboard-pie-chart.component.css']
})
export class DashboardPieChartComponent  {

  @Input() series ?: number[];

  public chartOptions: Partial<ChartOptions>;

  constructor() {
    this.chartOptions = {
      series: [20,10],
      chart: {
        type: "donut",
        width: 380,
        
      },

      dataLabels: {
        enabled: false
      },
      stroke: {
        show: true,
        width: 2,
        colors: ["transparent"]
      },

      theme: {
        monochrome: {
          enabled: false
        }
      },
      plotOptions: {
        pie: {
          donut: {
            labels: {
              show: true,
              name: {
                show: true,
              },
              value: {
                show: true,
                formatter: function (val: any) {
                  return val?.toFixed(2);
                },
              },
              total: {
                show: true,
                formatter: function (w: any) {
                  return w.globals.seriesTotals.reduce((a: any, b: any) => {
                    return a + b;
                  }, 0)?.toFixed(2);
                },
              },
            },
          },
        },
      },
      labels: ["JOBS", "SERVICES"],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200
            },
            legend: {
              position: "bottom"
            }
          }
        }
      ]
    }; 
  }

} 

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: any;
  theme : ApexTheme;
  plotOptions : ApexPlotOptions
  dataLabels : ApexDataLabels;
  stroke : ApexStroke;
};