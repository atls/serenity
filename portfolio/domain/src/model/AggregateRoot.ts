export interface DomainEvent {
  $name?: string
  $version?: number
}

export interface AggregateRootProperties {
  id: string
  version: number
}

export abstract class AggregateRoot implements AggregateRootProperties {
  id: string

  version: number = 0

  private readonly domainEvents: Array<DomainEvent> = []

  private removed: boolean = false

  constructor(id: string) {
    this.id = id
  }

  pullDomainEvents(): Array<DomainEvent> {
    const events = [...this.domainEvents]

    this.domainEvents.length = 0

    return events
  }

  isDeleted(): boolean {
    return this.removed
  }

  protected when(event: DomainEvent): void {
    this.apply(event)
    this.version += 1
    this.domainEvents.push(event)
  }

  protected delete(event: DomainEvent): void {
    this.removed = true
    this.when(event)
  }

  private apply(event: DomainEvent): void {
    const handler: unknown = Reflect.get(this, `when${event.constructor.name}`)

    if (typeof handler === 'function') {
      Reflect.apply(handler, this, [event])
    }
  }
}
