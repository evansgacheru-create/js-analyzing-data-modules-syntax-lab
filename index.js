function combineUsers(...arrays) {
  const users = [].concat(...arrays);
  const merge_date = `${new Date().getMonth() + 1}/${new Date().getDate()}/${new Date().getFullYear()}`;

  return {
    users,
    merge_date
  };
}

module.exports = {
  ...(typeof combineUsers !== 'undefined' && { combineUsers })
};