import { globSync } from 'node:fs';

import Ajv from 'ajv';

import { readFile } from '../helper.js';
import expect from '../expect.js';


describe('JSON schema', function() {

  let validator;

  before(function() {
    const schema = readFile('resources/schema/moddle.json');

    validator = new Ajv().compile(JSON.parse(schema));
  });


  for (const file of globSync('test/fixtures/model/**/*.json')) {

    it(`should validate fixture: ${file}`, function() {

      // given
      const model = JSON.parse(readFile(file));

      // then
      expect(validator(model)).to.be.true;
    });

  }

});
