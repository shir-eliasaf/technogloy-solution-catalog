import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Solution, SolutionDocument } from './schemas/solution.schema';
import { CreateSolutionDto } from './dto/create-solution.dto';
import { UpdateSolutionDto } from './dto/update-solution.dto';

@Injectable()
export class SolutionService {
  constructor(
    @InjectModel(Solution.name) private solutionModel: Model<SolutionDocument>,
  ) {}

  async create(createSolutionDto: CreateSolutionDto): Promise<Solution> {
    const createdSolution = new this.solutionModel(createSolutionDto);
    return createdSolution.save();
  }

  async findAll(): Promise<Solution[]> {
    return this.solutionModel.find().populate('category competitors').exec();
  }

  async findOne(id: string): Promise<Solution> {
    const solution = await this.solutionModel.findById(id).exec();
    if (!solution) {
      throw new NotFoundException(`Solution with ID ${id} not found`);
    }
    return solution;
  }

  async update(
    id: string,
    updateSolutionDto: UpdateSolutionDto,
  ): Promise<Solution> {
    const updated = await this.solutionModel
      .findByIdAndUpdate(id, updateSolutionDto, { new: true })
      .exec();
    if (!updated) {
      throw new NotFoundException(`Solution with ID ${id} not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<Solution> {
    const deleted = await this.solutionModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(`Solution with ID ${id} not found`);
    }
    return deleted;
  }

  async addCompetitor(id: string, competitorId: string): Promise<Solution> {
    const tech = await this.solutionModel.findById(id);
    if (!tech) throw new NotFoundException(`Technology ${id} not found`);

    const competitor = await this.solutionModel.findById(competitorId);
    if (!competitor)
      throw new NotFoundException(`Competitor ${competitorId} not found`);

    if (!tech.competitors.includes(new Types.ObjectId(competitorId))) {
      tech.competitors.push(new Types.ObjectId(competitorId));
      await tech.save();
    }

    return tech.populate('competitors');
  }

  async searchSolutions(
    query?: string,
    category?: string,
  ): Promise<Solution[]> {
    const filter: any = {};
    console.log('searchSolutions', query, category);
    if (query) {
      filter.$or = [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
      ];
    }

    if (category) {
      filter.category = category;
    }

    return this.solutionModel
      .find(filter)
      .populate('category competitors')
      .exec();
  }
}
