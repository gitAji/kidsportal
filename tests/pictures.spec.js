import { existsSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { lessonPicture, PICTURE_FILES } from '../src/app/utils/lessonPicture';

test('every lesson picture has its file', () => {
    expect(PICTURE_FILES.filter((name) => !existsSync(`public/images/lesson/${name}.svg`))).toEqual([]);
});

test('a card gets a picture of what it says, or none', () => {
    expect(lessonPicture("The letter A says 'ah', like in apple.")).toBe('red-apple');
    expect(lessonPicture('A dog is an animal that can learn tricks.')).toBe('dog-face');
    expect(lessonPicture('Cookies are small pieces of data that websites store.')).toBe('globe-with-meridians');
    expect(lessonPicture('The mouse moves up.', 'Find the cheese.')).toBe('mouse-face');
    expect(lessonPicture('பூனை பால் குடிக்கிறது.')).toBe('cat-face');
    expect(lessonPicture('Now we can put these ideas together.')).toBeNull();
    expect(lessonPicture('A word family shares the same root.')).toBeNull();
});
