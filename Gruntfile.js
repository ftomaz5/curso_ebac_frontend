module.exports = function (grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        // Compila o LESS para CSS
        less: {
            development: {
                files: {
                    'dev/styles/main.css': 'less/styles.less'
                }
            },
            production: {
                options: {
                    compress: true
                },
                files: {
                    'dist/styles/main.min.css': 'less/styles.less'
                }
            }
        },

        // Comprime o JavaScript
        uglify: {
            target: {
                files: {
                    'dist/scripts/main.min.js': 'src/scripts/main.js'
                }
            }
        },

        // Observa mudanças nos arquivos LESS e JS
        watch: {
            less: {
                files: ['less/**/*.less'],
                tasks: ['less:development']
            },
            js: {
                files: ['src/scripts/**/*.js'],
                tasks: ['uglify']
            }
        }
    });

    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-watch');

    grunt.registerTask('default', ['less:development', 'less:production', 'uglify']);
};
