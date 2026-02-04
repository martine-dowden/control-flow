import { Component } from '@angular/core';
import { EmploymentStatus, User, Users } from '../data';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { map, Observable, of, shareReplay, startWith } from 'rxjs';

@Component({
  selector: 'app-for-loop',
  imports: [ CommonModule, ReactiveFormsModule ],
  templateUrl: './for-loop.html',
  styleUrl: './for-loop.scss',
})
export class ForLoop {

  public readonly employmentStatus = EmploymentStatus;

  public readonly fullList: User[] = Users.sort((a, b) => {
    if (a.firstName < b.firstName) { return -1 }
    if (b.firstName < a.firstName) { return 1 }
    return 0
  })

  public readonly filterControl = new FormControl<string>('')

  public readonly users$: Observable<User[]> =  this.filterControl.valueChanges.pipe(
    startWith(this.filterControl.value),
    map(filterValue => this._filterList({ list: this.fullList, filterValue })),
    shareReplay()
  )

  private _filterList({ list, filterValue }: { list: User[], filterValue: string | null }): User[] {
    if (!filterValue){ return list }
    const sanitizedValue = filterValue.trim().toLocaleLowerCase()
    if (!sanitizedValue) { return list }
    return list.filter(user => Object.values(user).toString().toLowerCase().includes(filterValue))
  }

  public trackById(index: number, user: User): number {
    return user.id
  }

}
