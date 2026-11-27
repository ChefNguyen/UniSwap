import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BadRequestException } from '@nestjs/common';
import { studentEmail } from '../src/modules/auth/account.service';

test('chấp nhận hậu tố miền trường và giữ quy tắc miền chính xác', () => {
  process.env.STUDENT_EMAIL_DOMAINS = 'student.example.test, .EDU.VN';

  assert.equal(studentEmail(' SinhVien@HCMUT.EDU.VN '), 'sinhvien@hcmut.edu.vn');
  assert.equal(studentEmail('user@student.university.edu.vn'), 'user@student.university.edu.vn');
  assert.equal(studentEmail('user@student.example.test'), 'user@student.example.test');

  for (const email of [
    'user@gmail.com',
    'user@edu.vn',
    'user@hcmut.edu.vn.example.com',
    'user@notedu.vn',
    'user@other.student.example.test',
    'user@school..edu.vn',
    'user@hcmut.edu.vn@example.com',
  ]) {
    assert.throws(() => studentEmail(email), BadRequestException, email);
  }
});
