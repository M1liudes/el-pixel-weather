import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForecastWeek } from './forecast-week';

describe('ForecastWeek', () => {
    let component: ForecastWeek;
    let fixture: ComponentFixture<ForecastWeek>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ForecastWeek],
        }).compileComponents();

        fixture = TestBed.createComponent(ForecastWeek);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
