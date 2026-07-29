import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitiesNavigate } from './cities-navigate';

describe('CitiesNavigate', () => {
    let component: CitiesNavigate;
    let fixture: ComponentFixture<CitiesNavigate>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [CitiesNavigate],
        }).compileComponents();

        fixture = TestBed.createComponent(CitiesNavigate);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
