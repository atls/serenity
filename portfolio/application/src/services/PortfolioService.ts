import { Inject }                     from '@nestjs/common'
import { Injectable }                 from '@nestjs/common'

import { Portfolio }                  from '@portfolio/domain'
import { PortfolioEntityRepository }  from '@portfolio/persistence'
import { ImageOwnership }             from '@protos/files/images'

import { CreatePortfolioCommand }     from '../commands/index.js'
import { UpdatePortfolioCommand }     from '../commands/index.js'
import { PortfolioAccessDeniedError } from './errors/portfolio-access-denied.error.js'
import { SpecialistAccess }           from './SpecialistAccess.js'

@Injectable()
export class PortfolioService {
  constructor(
    @Inject(SpecialistAccess) private readonly access: SpecialistAccess,
    @Inject(ImageOwnership) private readonly images: ImageOwnership,
    @Inject(PortfolioEntityRepository)
    private readonly portfolioRepository: PortfolioEntityRepository
  ) {}

  async create(command: CreatePortfolioCommand) {
    await this.access.requireSpecialist(command.userId)
    if (command.images.length && !(await this.images.owns(command.userId, command.images)))
      throw new PortfolioAccessDeniedError()
    const portfolio = await Portfolio.create(
      command.id,
      command.userId,
      command.name,
      command.images
    )

    await this.portfolioRepository.save(portfolio)

    return portfolio
  }

  async update(command: UpdatePortfolioCommand) {
    await this.access.requireSpecialist(command.userId)
    const portfolio = await this.portfolioRepository.getById(command.id)
    if (!command.userId || portfolio.userId !== command.userId)
      throw new PortfolioAccessDeniedError()
    if (command.images.length && !(await this.images.owns(command.userId, command.images)))
      throw new PortfolioAccessDeniedError()

    portfolio.update(command.name, command.images)

    await this.portfolioRepository.save(portfolio)

    return portfolio
  }
}
