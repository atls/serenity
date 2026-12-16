import { Inject }                    from '@nestjs/common'
import { Injectable }                from '@nestjs/common'
import { ForbiddenException }        from '@nestjs/common'

import { Portfolio }                 from '@portfolio/domain'
import { PortfolioEntityRepository } from '@portfolio/persistence'
import { ImageOwnership }            from '@protos/files/images'

import { CreatePortfolioCommand }    from '../commands/index.js'
import { UpdatePortfolioCommand }    from '../commands/index.js'

@Injectable()
export class PortfolioService {
  constructor(
    @Inject(ImageOwnership) private readonly images: ImageOwnership,
    @Inject(PortfolioEntityRepository)
    private readonly portfolioRepository: PortfolioEntityRepository
  ) {}

  async create(command: CreatePortfolioCommand) {
    if (command.images.length && !(await this.images.owns(command.userId, command.images)))
      throw new ForbiddenException()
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
    const portfolio = await this.portfolioRepository.getById(command.id)
    if (!command.userId || portfolio.userId !== command.userId) throw new ForbiddenException()
    if (command.images.length && !(await this.images.owns(command.userId, command.images)))
      throw new ForbiddenException()

    portfolio.update(command.name, command.images)

    await this.portfolioRepository.save(portfolio)

    return portfolio
  }
}
