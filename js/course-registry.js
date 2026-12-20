window.StudyCourses = (() => {
  const courses = []
  const map = new Map()

  /**
   * Register a course plugin.
   * Friends contributing a new subject only need to call StudyCourses.register({ ... }).
   * See courses/_template.js and CONTRIBUTING.md for the full schema.
   */
  function register(course) {
    if (!course || !course.id || !course.name || !Array.isArray(course.chapters)) {
      throw new Error('Invalid course plugin: missing id, name, or chapters')
    }
    const normalized = {
      shortName: course.shortName || course.name.slice(0, 4),
      icon: course.icon || '📘',
      accent: course.accent || '#2563eb',
      accentDark: course.accentDark || '#60a5fa',
      subtitle: course.subtitle || '',
      editionNote: course.editionNote || '',
      chapters: course.chapters,
      topics: Array.isArray(course.topics) ? course.topics : [],
      formulas: Array.isArray(course.formulas) ? course.formulas : [],
      hasLab: Boolean(course.hasLab),
      labRenderer: course.labRenderer || null,
      examTips: Array.isArray(course.examTips) ? course.examTips : [],
      externalLinks: Array.isArray(course.externalLinks) ? course.externalLinks : [],
      ...course
    }
    if (map.has(normalized.id)) {
      const idx = courses.findIndex(c => c.id === normalized.id)
      courses[idx] = normalized
    } else {
      courses.push(normalized)
    }
    map.set(normalized.id, normalized)
    return normalized
  }

  function list() { return courses.slice() }
  function get(id) { return map.get(id) || courses[0] || null }
  function has(id) { return map.has(id) }

  return { register, list, get, has }
})()
