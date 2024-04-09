import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateMeetingRoomDto } from './dto/create-meeting-room.dto';
import { UpdateMeetingRoomDto } from './dto/update-meeting-room.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { MeetingRoom } from './entities/meeting-room.entity';
import { Like, Repository } from 'typeorm';

@Injectable()
export class MeetingRoomService {
  @InjectRepository(MeetingRoom)
  private repository: Repository<MeetingRoom>;

  initData() {
    const room1 = new MeetingRoom();
    room1.name = '木星';
    room1.capacity = 10;
    room1.equipment = '白板';
    room1.location = '一层西';

    const room2 = new MeetingRoom();
    room2.name = '金星';
    room2.capacity = 5;
    room2.equipment = '';
    room2.location = '二层东';

    const room3 = new MeetingRoom();
    room3.name = '天王星';
    room3.capacity = 30;
    room3.equipment = '白板，电视';
    room3.location = '三层东';

    this.repository.insert([room1, room2, room3]);
  }

  async create(createMeetingRoomDto: CreateMeetingRoomDto) {
    const room = await this.repository.findOneBy({
      name: createMeetingRoomDto.name,
    });
    if (room) {
      throw new BadRequestException('会议室名称已存在');
    }
    return await this.repository.insert(createMeetingRoomDto);
  }

  async findAll(pageNo: number, pageSize: number, query: Record<string, any>) {
    const skipCount = (pageNo - 1) * pageSize;

    const condition: Record<string, any> = {};
    if (query?.name) condition.name = Like(`%${query.name}%`);
    if (query?.equipment) condition.equipment = Like(`%${query.equipment}%`);
    if (query?.capacity) condition.capacity = query.capacity;

    const [meetingRooms, totalCount] = await this.repository.findAndCount({
      skip: skipCount,
      take: pageSize,
      where: condition,
    });

    return {
      meetingRooms,
      totalCount,
    };
  }

  async findOne(id: number) {
    return await this.repository.findOneBy({ id });
  }

  async update(updateMeetingRoomDto: UpdateMeetingRoomDto) {
    const room = await this.repository.findOneBy({
      id: updateMeetingRoomDto.id,
    });
    if (!room) {
      throw new BadRequestException('会议室不存在');
    }
    room.name = updateMeetingRoomDto.name;
    room.capacity = updateMeetingRoomDto.capacity;
    room.location = updateMeetingRoomDto.location;
    if (updateMeetingRoomDto.description) {
      room.description = updateMeetingRoomDto.description;
    }
    if (updateMeetingRoomDto.equipment) {
      room.equipment = updateMeetingRoomDto.equipment;
    }
    return await this.repository.update({ id: updateMeetingRoomDto.id }, room);
  }

  async remove(id: number) {
    return await this.repository.delete(id);
  }
}
