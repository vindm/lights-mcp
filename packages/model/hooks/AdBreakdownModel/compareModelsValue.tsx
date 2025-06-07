export const deepDiffMapper = (function () {
  return {
    VALUE_CREATED: 'created',
    VALUE_UPDATED: 'updated',
    VALUE_DELETED: 'deleted',
    VALUE_UNCHANGED: 'unchanged',

    map: function (obj1, obj2) {
      if (this.isFunction(obj1) || this.isFunction(obj2)) {
        throw 'Invalid argument. Function given, object expected.';
      }

      if (this.isValue(obj1) || this.isValue(obj2)) {
        const comparison = this.compareValues(obj1, obj2);
        return {
          type: comparison,
          oldData: obj1,
          data: obj2
        };
      }

      const diff = {};
      let hasDifference = false;

      for (const key in obj1) {
        if (this.isFunction(obj1[key])) {
          continue;
        }

        const value2 = obj2 !== undefined ? obj2[key] : undefined;

        const result = this.map(obj1[key], value2);

        if (result?.type !== this.VALUE_UNCHANGED) {
          diff[key] = result;
          hasDifference = true;
        } else {
          diff[key] = null;
        }
      }

      for (const key in obj2) {
        if (this.isFunction(obj2[key]) || diff[key] !== undefined) {
          continue;
        }

        const result = this.map(undefined, obj2[key]);
        if (result?.type !== this.VALUE_UNCHANGED) {
          diff[key] = result;
          hasDifference = true;
        }
      }

      return hasDifference && !Object.values(diff).every((v) => v === null) ? diff : null;
    },

    compareValues: function (value1, value2) {
      if (value1 === value2) {
        return this.VALUE_UNCHANGED;
      }
      if (this.isDate(value1) && this.isDate(value2) && value1.getTime() === value2.getTime()) {
        return this.VALUE_UNCHANGED;
      }
      if (value1 === undefined) {
        return this.VALUE_CREATED;
      }
      if (value2 === undefined) {
        return this.VALUE_DELETED;
      }
      return this.VALUE_UPDATED;
    },

    isFunction: function (x) {
      return Object.prototype.toString.call(x) === '[object Function]';
    },

    isArray: function (x) {
      return Object.prototype.toString.call(x) === '[object Array]';
    },

    isDate: function (x) {
      return Object.prototype.toString.call(x) === '[object Date]';
    },

    isObject: function (x) {
      return Object.prototype.toString.call(x) === '[object Object]';
    },

    isValue: function (x) {
      return !this.isObject(x) && !this.isArray(x);
    }
  };
})();

export const compareModelsValue = (modelValue1, modelValue2) => {
  // eslint-disable-next-line no-console
  console.log('compareModelsValue', deepDiffMapper.map(modelValue1, modelValue2), {
    modelValue1,
    modelValue2
  });
};
