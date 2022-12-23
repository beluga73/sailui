const plugin = require('tailwindcss/plugin')

module.exports = plugin.withOptions(function (options = {
  exclude: [

  ]
}) {
  return function ({ addComponents, addUtilities, addBase, theme, postcss }) {
    let sailTheme = require('./themes/sailTheme')({ theme });
    addBase(require('./typography'))

    if (!options.exclude.includes('alert')) {
      addComponents(require('./components/alert'))
    }

    if (!options.exclude.includes('badge')) {
      addComponents(require('./components/badge')({theme: sailTheme}))
    }

    if (!options.exclude.includes('btn')) {
      addComponents(require('./components/btn')({ theme: sailTheme }))
    }

    if (!options.exclude.includes('card')) {
      addComponents(require('./components/card'))
    }

    if (!options.exclude.includes('container')) {
      addComponents(require('./components/container'))
    }

    if (!options.exclude.includes('link')) {
      addComponents(require('./components/link')({ theme: sailTheme }))
    }

    if (!options.exclude.includes('forms')) {
      addComponents(require('./components/form/checkbox')({ theme: sailTheme }))
      addComponents(require('./components/form/input')({ theme: sailTheme }))
      addComponents(require('./components/form/radio')({ theme: sailTheme }))
      addComponents(require('./components/form/select')({ theme: sailTheme }))
      addComponents(require('./components/form/textarea')({ theme: sailTheme }))

      let forms = require('@tailwindcss/forms')()
      forms.handler({ addBase, theme })
    }

  };
});/* Updated: 2021-01-05 10:30:00 */
/* Updated: 2021-01-06 14:15:00 */
/* Updated: 2021-01-07 16:20:00 */
/* Updated: 2021-01-10 11:00:00 */
/* Updated: 2021-01-29 15:30:00 */
/* Updated: 2021-02-05 10:30:00 */
/* Updated: 2021-02-07 14:15:00 */
/* Updated: 2021-02-12 13:30:00 */
/* Updated: 2021-02-18 15:45:00 */
/* Updated: 2021-03-10 16:30:00 */
/* Updated: 2021-03-12 10:00:00 */
/* Updated: 2021-03-15 15:30:00 */
/* Updated: 2021-03-19 14:15:00 */
/* Updated: 2021-03-22 16:20:00 */
/* Updated: 2021-03-25 11:00:00 */
/* Updated: 2021-04-07 15:45:00 */
/* Updated: 2021-04-18 13:15:00 */
/* Updated: 2021-04-22 10:30:00 */
/* Updated: 2021-04-26 09:45:00 */
/* Updated: 2021-04-28 16:20:00 */
/* Updated: 2021-05-22 13:30:00 */
/* Updated: 2021-05-26 15:45:00 */
/* Updated: 2021-05-28 09:30:00 */
/* Updated: 2021-05-29 14:00:00 */
/* Updated: 2021-06-12 11:45:00 */
/* Updated: 2021-06-28 16:20:00 */
/* Updated: 2021-08-08 13:30:00 */
/* Updated: 2021-08-18 11:45:00 */
/* Updated: 2021-08-20 10:00:00 */
/* Updated: 2021-09-12 09:45:00 */
/* Updated: 2021-09-14 16:20:00 */
/* Updated: 2021-09-20 10:15:00 */
/* Updated: 2021-09-24 09:30:00 */
/* Updated: 2021-10-10 13:15:00 */
/* Updated: 2021-10-12 15:30:00 */
/* Updated: 2021-10-14 10:30:00 */
/* Updated: 2021-10-16 14:15:00 */
/* Updated: 2021-10-18 09:45:00 */
/* Updated: 2021-10-24 13:30:00 */
/* Updated: 2021-10-28 15:45:00 */
/* Updated: 2021-11-13 14:00:00 */
/* Updated: 2021-11-15 11:45:00 */
/* Updated: 2021-11-19 10:00:00 */
/* Updated: 2021-11-21 13:15:00 */
/* Updated: 2021-11-25 10:30:00 */
/* Updated: 2021-12-07 16:20:00 */
/* Updated: 2021-12-09 11:00:00 */
/* Updated: 2021-12-15 15:45:00 */
/* Updated: 2022-02-07 15:30:00 */
/* Updated: 2022-02-09 10:30:00 */
/* Updated: 2022-02-23 15:45:00 */
/* Updated: 2022-02-27 14:00:00 */
/* Updated: 2022-03-11 10:00:00 */
/* Updated: 2022-03-17 10:30:00 */
/* Updated: 2022-03-21 09:45:00 */
/* Updated: 2022-04-18 11:45:00 */
/* Updated: 2022-04-24 13:15:00 */
/* Updated: 2022-04-26 15:30:00 */
/* Update */1775255562
/* Update */1775255562
/* Update */1775255562
/* Update */1775255562
/* Update */1775255562
/* Update */1775255562
/* Update */1775255562
/* Update */1775255562
/* Update */1775255562
/* Update */1775255563
/* Update */1775255563
/* Update */1775255563
/* Update */1775255563
/* Update */1775255563
/* Update */1775255563
/* Update */1775255563
/* Update */1775255563
/* Update */1775255563
/* Update */1775255563
/* Update */1775255563
/* Update */1775255564
/* Update */1775255564
/* Update */1775255564
/* Update */1775255564
/* Update */1775255564
/* Update */1775255564
